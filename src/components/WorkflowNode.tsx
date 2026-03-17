import { motion } from "framer-motion";
import { WorkflowStep } from "@/data/workflowData";
import { cn } from "@/lib/utils";

interface WorkflowNodeProps {
  step: WorkflowStep;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

const categoryColors: Record<string, string> = {
  input: "border-neon-cyan/40 hover:border-neon-cyan/70",
  frontend: "border-neon-blue/40 hover:border-neon-blue/70",
  backend: "border-neon-violet/40 hover:border-neon-violet/70",
  ai: "border-primary/40 hover:border-primary/70",
  data: "border-neon-cyan/40 hover:border-neon-cyan/70",
  output: "border-emerald-500/40 hover:border-emerald-500/70",
};

const WorkflowNode = ({ step, index, isActive, isCompleted, onClick }: WorkflowNodeProps) => {
  const Icon = step.icon;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center gap-2 p-4 rounded-xl glass border-2 transition-all duration-300 cursor-pointer min-w-[100px] group",
        categoryColors[step.category],
        isActive && "glow-blue border-primary/80 scale-105",
        isCompleted && "border-primary/50 opacity-80"
      )}
    >
      {/* Active pulse ring */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-primary/50"
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      {/* Step number */}
      <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-mono text-muted-foreground">
        {index + 1}
      </span>

      <div className={cn(
        "p-2 rounded-lg transition-colors",
        isActive ? "bg-primary/20" : "bg-muted/50 group-hover:bg-muted"
      )}>
        <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
      </div>

      <span className={cn(
        "text-xs font-medium text-center leading-tight",
        isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
      )}>
        {step.label}
      </span>

      {/* LLM special pulse */}
      {step.id === 8 && (
        <motion.div
          className="absolute inset-0 rounded-xl bg-primary/5"
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
};

export default WorkflowNode;
