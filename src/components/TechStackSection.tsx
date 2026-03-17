import { motion } from "framer-motion";
import { techStack } from "@/data/workflowData";

const colorMap: Record<string, string> = {
  "neon-cyan": "hover:border-neon-cyan/50 hover:shadow-[0_0_15px_hsl(185_100%_55%/0.2)]",
  "neon-blue": "hover:border-neon-blue/50 hover:shadow-[0_0_15px_hsl(225_100%_60%/0.2)]",
  "neon-violet": "hover:border-neon-violet/50 hover:shadow-[0_0_15px_hsl(270_100%_65%/0.2)]",
};

const TechStackSection = () => {
  return (
    <section id="tech-stack" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-gradient">Tech</span> Stack
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            The technologies powering the Agentic AI Sales Consultant pipeline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className={`glass rounded-xl p-5 border-2 border-transparent transition-all duration-300 cursor-default ${colorMap[tech.color]}`}
            >
              <h3 className="font-semibold text-foreground text-sm mb-2">{tech.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{tech.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
