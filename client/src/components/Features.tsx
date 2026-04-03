import React from "react";
import { motion } from "framer-motion";
import { Cpu, Columns, Layers, Activity, ZapIcon, ArrowRight } from "lucide-react";

const features = [
  {
    title: "Bring Your Own AI",
    description: "Connect OpenAI, Anthropic, Google, HuggingFace, and more. Use your own API keys for total control and transparency.",
    icon: <Cpu className="h-7 w-7 text-primary" />,
    color: "blue",
  },
  {
    title: "Side-by-Side Comparison",
    description: "Run different AI models with the same prompt and compare their outputs, latency, and costs in real-time.",
    icon: <Columns className="h-7 w-7 text-secondary" />,
    color: "pink",
  },
  {
    title: "Visual Workflow Builder",
    description: "Design multi-step AI pipelines with a graphical interface. Use the output of one model as the input for another.",
    icon: <Layers className="h-7 w-7 text-emerald-500" />,
    color: "emerald",
  },
  {
    title: "Pro-Developer Playground",
    description: "Advanced controls for system prompts, temperature, and top-p. Debug and iterate on prompts like a pro.",
    icon: <Activity className="h-7 w-7 text-blue-600" />,
    color: "blue-light",
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-black tracking-tight mb-6"
          >
            Built for the Modern <span className="text-gradient">AI Stack</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-neutral"
          >
            Zentrix provides the professional-grade tools you need to build, test, and ship mission-critical AI features.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ translateY: -8 }}
              className="group relative p-10 rounded-[32px] bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-primary/50 transition-all duration-500 shadow-sm hover:shadow-2xl"
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <ZapIcon className="h-4 w-4 text-secondary fill-secondary/20" />
              </div>
              
              <div className="w-16 h-16 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-primary transition-colors text-foreground">
                {feature.title}
              </h3>
              
              <p className="text-neutral leading-relaxed font-medium">
                {feature.description}
              </p>
              
              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-white/5 flex items-center gap-2 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                LEARN MORE <ArrowRight className="h-3 w-3" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


