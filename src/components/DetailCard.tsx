import { motion, AnimatePresence } from "framer-motion";
import { WorkflowStep } from "@/data/workflowData";
import { Clock, BarChart3, X } from "lucide-react";

interface DetailCardProps {
  step: WorkflowStep | null;
  onClose: () => void;
}

const DetailCard = ({ step, onClose }: DetailCardProps) => {
  if (!step) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={step.id}
        initial={{ opacity: 0, y: 20, height: 0 }}
        animate={{ opacity: 1, y: 0, height: "auto" }}
        exit={{ opacity: 0, y: 20, height: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-strong rounded-xl p-6 max-w-2xl mx-auto"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <step.icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{step.label}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-muted transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {step.details}
        </p>

        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-neon-cyan" />
            <span className="text-xs font-mono text-muted-foreground">Latency: {step.latency}</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-mono text-muted-foreground">Confidence: {step.confidence}%</span>
            <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${step.confidence}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DetailCard;
