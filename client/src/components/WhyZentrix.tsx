import React from "react";
import { motion } from "framer-motion";
import { Zap, Shield, Code, Sparkles, Rocket } from "lucide-react";

export const WhyZentrix: React.FC = () => {
  return (
    <section id="why-zentrix" className="py-32 overflow-hidden bg-mesh">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest mb-6 border border-primary/20">
             <Sparkles className="h-3 w-3" /> Why Zentrix
          </div>
          <h2 className="text-4xl lg:text-7xl font-black mb-8 leading-[0.95] tracking-tighter">
            PROMPT ONCE.<br />
            <span className="text-gradient italic">DEPLOY ANYWHERE.</span>
          </h2>
          <div className="space-y-8">
            {[
              { 
                title: "Vendor Agnostic", 
                desc: "Switch between OpenAI, Claude, and Llama without touching a single line of application code.",
                icon: <Code className="h-5 w-5 text-primary" />,
                bg: "bg-primary/10"
              },
              { 
                title: "Privacy by Design", 
                desc: "Your data is never used for training. We provide a secure buffer between you and the LLM providers.",
                icon: <Shield className="h-5 w-5 text-emerald-500" />,
                bg: "bg-emerald-500/10"
              },
              { 
                title: "Unified Monitoring", 
                desc: "One dashboard to rule them all. Detailed observability for every inference across your entire stack.",
                icon: <Zap className="h-5 w-5 text-secondary" />,
                bg: "bg-secondary/10"
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 group">
                 <div className={`${item.bg} w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                    {item.icon}
                 </div>
                 <div>
                    <h4 className="text-xl font-bold mb-2 tracking-tight text-foreground">{item.title}</h4>
                    <p className="text-neutral font-medium leading-relaxed">{item.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative"
        >
          <div className="absolute -inset-4 bg-primary/20 blur-[100px] rounded-full -z-10" />
          <div className="p-10 rounded-[40px] border border-gray-200 dark:border-white/10 glass shadow-2xl relative overflow-hidden">
             <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-3">
                 <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                 <h4 className="text-sm font-black uppercase tracking-widest text-foreground">Global Performance</h4>
               </div>
               <span className="text-xs text-neutral font-bold tracking-tighter">Live Benchmark</span>
             </div>
             
             <div className="space-y-8">
                {[
                  { name: 'GPT-4o (Standard)', val: 65, color: 'bg-primary' },
                  { name: 'Claude 3.5 (Optimized)', val: 85, color: 'bg-secondary' },
                  { name: 'Zentrix + Gemini 1.5', val: 95, color: 'bg-emerald-500' }
                ].map((model, i) => (
                   <div key={i}>
                      <div className="flex justify-between text-[11px] font-black mb-3 uppercase tracking-wider text-neutral">
                         <span>{model.name}</span>
                         <span className="text-foreground">{model.val}% Efficiency</span>
                      </div>
                      <div className="h-3 w-full bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden border border-gray-200 dark:border-white/5">
                         <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${model.val}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                            className={`h-full ${model.color} rounded-full relative shadow-[0_0_20px_rgba(37,99,235,0.3)]`}
                         >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
                         </motion.div>
                      </div>
                   </div>
                ))}
             </div>
             
             <div className="mt-10 p-6 bg-muted/50 dark:bg-black/20 rounded-2xl border border-dashed border-border text-center">
                <p className="text-xs font-bold text-neutral">Lowering your cloud spend by <span className="text-secondary italic text-lg text-glow-pink">up to 40%</span> through intelligent model routing.</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const CTASection: React.FC = () => {
   return (
      <section className="py-32 relative bg-mesh">
         <div className="container mx-auto px-6 lg:px-12">
            <motion.div
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="relative rounded-[48px] bg-[#020617] p-12 md:p-24 text-center overflow-hidden border border-white/5"
            >
               {/* Animated Background */}
               <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary blur-[120px] animate-pulse" />
                  <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary blur-[120px]" />
               </div>
               
               <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-8 border border-white/10">
                     <Rocket className="h-4 w-4 text-secondary" /> Ready to scale?
                  </div>
                  <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
                     SHIP FASTER.<br />
                     <span className="text-gradient italic">REDUCE COSTS.</span>
                  </h2>
                  <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                     Join the next generation of AI engineers. Start building with 
                     the world's most powerful AI playground today.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-6">
                     <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-5 bg-primary text-white rounded-2xl text-lg font-black shadow-[0_20px_40px_-10px_rgba(37,99,235,0.6)]"
                     >
                        Get Early Access
                     </motion.button>
                     <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-5 bg-white/5 text-white rounded-2xl text-lg font-black border border-white/10 hover:bg-white/10"
                     >
                        Chat with Sales
                     </motion.button>
                  </div>
               </div>
            </motion.div>
         </div>
      </section>
   );
};


