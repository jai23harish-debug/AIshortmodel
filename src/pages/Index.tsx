import HeroSection from "@/components/HeroSection";
import WorkflowSection from "@/components/WorkflowSection";
import SimulationPanel from "@/components/SimulationPanel";
import TechStackSection from "@/components/TechStackSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <WorkflowSection />
      <SimulationPanel />
      <TechStackSection />

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-sm font-semibold text-foreground">Agentic AI Sales Consultant</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Interactive system architecture visualization — Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
