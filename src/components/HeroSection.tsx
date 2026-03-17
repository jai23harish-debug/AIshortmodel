import { motion } from "framer-motion";
import { Brain, Database, MessageSquare, ChevronDown } from "lucide-react";

const FloatingIcon = ({ icon: Icon, delay, x, y }: { icon: any; delay: number; x: string; y: string }) => (
  <motion.div
    className="absolute glass rounded-xl p-3 glow-blue"
    style={{ left: x, top: y }}
    animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
    transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
  >
    <Icon className="w-5 h-5 text-neon-blue" />
  </motion.div>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: "radial-gradient(ellipse at 30% 20%, hsl(225 100% 60% / 0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, hsl(270 100% 65% / 0.1) 0%, transparent 60%)",
          }}
        />
        <div className="absolute inset-0 grid-overlay opacity-40" />
      </div>

      {/* Floating icons */}
      <FloatingIcon icon={Brain} delay={0} x="15%" y="25%" />
      <FloatingIcon icon={Database} delay={1.5} x="80%" y="30%" />
      <FloatingIcon icon={MessageSquare} delay={3} x="75%" y="65%" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
            System Status: Operational
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-gradient">Agentic AI</span>
          <br />
          <span className="text-foreground">Sales Consultant</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Intelligent Conversational AI that Understands Buyer Intent — 
          from exploration to decision, powered by RAG and real-time reasoning.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#workflow"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 transition-all glow-blue"
          >
            Explore Workflow
            <ChevronDown className="w-4 h-4" />
          </a>
          <a
            href="#tech-stack"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg glass font-semibold text-sm text-foreground hover:bg-muted/50 transition-all"
          >
            View Architecture
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
