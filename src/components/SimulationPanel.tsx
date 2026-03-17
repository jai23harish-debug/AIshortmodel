import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, MessageSquare } from "lucide-react";
import { simulationMessages, workflowSteps } from "@/data/workflowData";

const SimulationPanel = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [processingStep, setProcessingStep] = useState(-1);
  const [confidence, setConfidence] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  const runSimulation = () => {
    setIsRunning(true);
    setVisibleMessages([]);
    setProcessingStep(-1);
    setConfidence(0);
    setIsTyping(false);

    // Show first user message
    setTimeout(() => setVisibleMessages([0]), 500);

    // Process through pipeline
    let step = 0;
    const stepInterval = setInterval(() => {
      if (step >= workflowSteps.length) {
        clearInterval(stepInterval);
        setIsTyping(true);
        // Show assistant response
        setTimeout(() => {
          setIsTyping(false);
          setVisibleMessages([0, 1]);
          setConfidence(92);
        }, 1500);

        // Show second exchange
        setTimeout(() => setVisibleMessages([0, 1, 2]), 4000);
        setTimeout(() => {
          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            setVisibleMessages([0, 1, 2, 3]);
            setConfidence(96);
            setIsRunning(false);
          }, 1500);
        }, 5500);
        return;
      }
      setProcessingStep(step);
      setConfidence(Math.min(90, (step / workflowSteps.length) * 95));
      step++;
    }, 300);
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-gradient-cyan">Live</span> Simulation
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Watch a sample conversation flow through the entire AI pipeline in real-time.
          </p>
        </motion.div>

        <div className="glass-strong rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">AI Sales Chat</span>
            </div>
            <div className="flex items-center gap-4">
              {/* Confidence meter */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-muted-foreground uppercase">Confidence</span>
                <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    animate={{ width: `${confidence}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">{Math.round(confidence)}%</span>
              </div>
              <button
                onClick={runSimulation}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium disabled:opacity-50 hover:brightness-110 transition-all"
              >
                <Play className="w-3 h-3" />
                {isRunning ? "Running..." : "Run Simulation"}
              </button>
            </div>
          </div>

          {/* Pipeline status */}
          {isRunning && processingStep >= 0 && processingStep < workflowSteps.length && (
            <div className="px-6 py-2 border-b border-white/5 bg-primary/5">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-mono text-muted-foreground">
                  Processing: {workflowSteps[processingStep]?.label}
                </span>
              </div>
            </div>
          )}

          {/* Chat messages */}
          <div className="p-6 min-h-[300px] space-y-4">
            {visibleMessages.length === 0 && !isRunning && (
              <div className="flex items-center justify-center h-[260px]">
                <p className="text-sm text-muted-foreground">Click "Run Simulation" to start</p>
              </div>
            )}

            <AnimatePresence>
              {visibleMessages.map((msgIndex) => {
                const msg = simulationMessages[msgIndex];
                return (
                  <motion.div
                    key={msgIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "glass rounded-bl-sm text-foreground"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Typing indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="glass rounded-xl rounded-bl-sm px-4 py-3 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimulationPanel;
