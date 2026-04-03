import React from "react";
import { motion } from "framer-motion";
import { Key, MessageSquare, Zap, Globe } from "lucide-react";

const steps = [
  {
    title: "Configure Your Keys",
    description: "Securely add your AI API keys. Zentrix never stores them; we use standard environment variables for your session.",
    icon: <Key className="h-6 w-6 text-blue-500" />,
  },
  {
    title: "Craft Your Prompt",
    description: "Write intuitive system and user prompts with full control over model parameters like temperature and top-p.",
    icon: <MessageSquare className="h-6 w-6 text-purple-500" />,
  },
  {
    title: "Run Side-by-Side",
    description: "Instantly trigger multiple models and view their outputs in parallel. No more switching browser tabs.",
    icon: <Zap className="h-6 w-6 text-yellow-500" />,
  },
  {
    title: "Deploy with API",
    description: "Use Zentrix Proxy to call any model through a unified endpoint. Switch models in production without changing code.",
    icon: <Globe className="h-6 w-6 text-emerald-500" />,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-32 relative overflow-hidden bg-mesh">
      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl lg:text-7xl font-black tracking-tight mb-8 text-foreground"
        >
          Step-by-Step <span className="text-gradient">Excellence.</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-neutral max-w-2xl mx-auto font-medium"
        >
          Going from zero to a production AI model comparison has never been this smooth.
        </motion.p>
      </div>

      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-1 bg-border/40 dark:bg-white/5 -z-10 rounded-full" />
        
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="bg-white dark:bg-white/5 border border-border dark:border-white/10 w-24 h-24 rounded-3xl flex items-center justify-center mb-8 shadow-2xl relative group-hover:scale-110 transition-transform duration-500">
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-xl bg-primary text-white text-xs font-black flex items-center justify-center shadow-xl ring-4 ring-[rgb(var(--background))]">
                {index + 1}
              </div>
              <div className="scale-125">
                {step.icon}
              </div>
            </div>
            
            <h3 className="text-2xl font-bold mb-4 tracking-tight text-foreground">{step.title}</h3>
            <p className="text-neutral text-sm leading-relaxed font-medium">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

