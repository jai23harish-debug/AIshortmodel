import { motion } from "framer-motion";

const stages = ["Explore", "Compare", "Decide"];

interface BuyerJourneyTrackerProps {
  activeStep: number;
}

const BuyerJourneyTracker = ({ activeStep }: BuyerJourneyTrackerProps) => {
  // Map workflow steps to journey stages
  const journeyStage = activeStep <= 3 ? 0 : activeStep <= 7 ? 1 : 2;

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Buyer Journey</span>
      <div className="flex items-center gap-1">
        {stages.map((stage, i) => (
          <div key={stage} className="flex items-center gap-1">
            <div className="flex items-center gap-1.5">
              <motion.div
                className={`w-2 h-2 rounded-full ${i <= journeyStage ? "bg-primary" : "bg-muted"}`}
                animate={i === journeyStage ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className={`text-xs font-mono ${i <= journeyStage ? "text-foreground" : "text-muted-foreground"}`}>
                {stage}
              </span>
            </div>
            {i < stages.length - 1 && (
              <div className={`w-6 h-px ${i < journeyStage ? "bg-primary" : "bg-muted"} mx-1`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyerJourneyTracker;
