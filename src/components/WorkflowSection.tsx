import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";
import { workflowSteps } from "@/data/workflowData";
import WorkflowNode from "./WorkflowNode";
import DetailCard from "./DetailCard";
import BuyerJourneyTracker from "./BuyerJourneyTracker";
import ViewToggle from "./ViewToggle";

const WorkflowSection = () => {
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeView, setActiveView] = useState("Data Flow");

  const resetWorkflow = useCallback(() => {
    setActiveStep(-1);
    setIsPlaying(false);
    setSelectedStep(null);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    if (activeStep >= workflowSteps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setActiveStep((prev) => prev + 1);
    }, 1500);
    return () => clearTimeout(timer);
  }, [isPlaying, activeStep]);

  const handlePlay = () => {
    if (activeStep >= workflowSteps.length - 1) {
      setActiveStep(-1);
    }
    setIsPlaying(true);
    if (activeStep < 0) setActiveStep(0);
  };

  return (
    <section id="workflow" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-gradient">Workflow</span> Visualization
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Interactive pipeline showing how user queries flow through the AI system — click any node for details.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <ViewToggle activeView={activeView} onViewChange={setActiveView} />
          
          <div className="flex items-center gap-4">
            <BuyerJourneyTracker activeStep={activeStep} />
            <div className="flex gap-2">
              <button
                onClick={isPlaying ? () => setIsPlaying(false) : handlePlay}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:brightness-110 transition-all"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? "Pause" : "Play Workflow"}
              </button>
              <button
                onClick={resetWorkflow}
                className="p-2 rounded-lg glass hover:bg-muted/50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Flow diagram */}
        <div className="relative overflow-x-auto pb-4">
          <div className="flex items-center gap-2 min-w-max px-4">
            {workflowSteps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <WorkflowNode
                  step={step}
                  index={index}
                  isActive={index === activeStep}
                  isCompleted={index < activeStep}
                  onClick={() => {
                    setSelectedStep(selectedStep === index ? null : index);
                    setActiveStep(index);
                  }}
                />
                {/* Connector */}
                {index < workflowSteps.length - 1 && (
                  <div className="relative w-8 h-px mx-1 flex-shrink-0">
                    <div className="absolute inset-0 bg-muted" />
                    {index < activeStep && (
                      <motion.div
                        className="absolute inset-0 bg-primary"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                        style={{ transformOrigin: "left" }}
                      />
                    )}
                    {/* Data packet */}
                    {index === activeStep - 1 && (
                      <motion.div
                        className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary"
                        initial={{ left: 0 }}
                        animate={{ left: "100%" }}
                        transition={{ duration: 0.5 }}
                        style={{ boxShadow: "0 0 8px hsl(225 100% 60% / 0.6)" }}
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* View-specific content */}
        {activeView === "Architecture" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 glass rounded-xl p-6 text-center"
          >
            <p className="text-sm text-muted-foreground font-mono">
              User → React UI → FastAPI Gateway → Agent Controller → [Intent | Memory | RAG] → GPT-4o-mini → Tool Manager → Response
            </p>
          </motion.div>
        )}

        {activeView === "AI Logic" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 glass rounded-xl p-6"
          >
            <h3 className="text-sm font-semibold mb-3 text-foreground">AI Decision Tree</h3>
            <div className="space-y-2 text-xs font-mono text-muted-foreground">
              <p>1. Parse intent → classify as [explore | compare | decide]</p>
              <p>2. If compare → trigger RAG retrieval + comparison tool</p>
              <p>3. If decide → fetch pricing + availability + generate CTA</p>
              <p>4. Confidence {"<"} 0.7 → request clarification from user</p>
              <p>5. Confidence ≥ 0.7 → generate response with citations</p>
            </div>
          </motion.div>
        )}

        {/* Detail card */}
        <div className="mt-6">
          <DetailCard
            step={selectedStep !== null ? workflowSteps[selectedStep] : null}
            onClose={() => setSelectedStep(null)}
          />
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
