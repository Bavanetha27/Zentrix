import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Sparkles, Play, Code, Database } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-mesh">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mt-10 rounded-full glass mb-8 border-primary/20">
              <Sparkles className="h-4 w-4 text-secondary animate-bounce text-glow" />
              <span className="text-xs font-bold tracking-wider uppercase text-primary">
                Now in Public Beta
              </span>
            </div>

            <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
              BRING YOUR AI.<br />
              <span className="text-gradient">
                BUILD WITHOUT<br />LIMITS.
              </span>
            </h1>

            <p className="text-xl text-neutral max-w-xl mb-10 leading-relaxed font-medium">
              Zentrix is the ultimate multimodal AI engine. Connect any API,
              orchestrate complex workflows, and benchmark models in a
              unified, high-performance playground.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-2xl text-lg font-black shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] transition-all"
              >
                Get Started Free <ArrowRight className="h-6 w-6" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-gray-200 dark:border-white/10 text-foreground rounded-2xl text-lg font-black flex items-center justify-center gap-3 hover:bg-gray-100 dark:hover:bg-white/5 transition-all"
              >
                <Terminal className="h-6 w-6" /> Explore Docs
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="glass rounded-[32px] p-4 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="bg-gray-950 rounded-2xl overflow-hidden aspect-[4/3] border border-white/5 relative">
                <div className="h-12 border-b border-white/5 flex items-center justify-between px-6 bg-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/30" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                    <div className="w-3 h-3 rounded-full bg-green-500/30" />
                  </div>
                </div>

                <div className="absolute left-0 top-12 bottom-0 w-16 border-r border-white/5 flex flex-col items-center py-6 gap-6">
                  <Code className="h-5 w-5 text-gray-500 hover:text-primary cursor-pointer" />
                  <Database className="h-5 w-5 text-gray-500 hover:text-primary cursor-pointer" />
                  <Play className="h-5 w-5 text-secondary animate-pulse" />
                </div>

                <div className="ml-16 mt-12 p-8 font-mono text-xs">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-2 h-2 rounded-full bg-secondary animate-ping" />
                    <span className="text-gray-400">Processing Multimodal Input...</span>
                  </div>

                  <div className="space-y-6 text-gray-300">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="text-primary font-bold mb-1">PROMPT_SYSTEM_01</div>
                      <div className="text-gray-500">Optimizing AI workflow for concurrency...</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                        <div className="text-[10px] text-primary mb-2 uppercase font-bold text-glow">GPT-4o</div>
                        <div className="h-2 w-full bg-primary/20 rounded-full" />
                      </div>
                      <div className="p-4 bg-secondary/10 rounded-xl border border-secondary/20">
                        <div className="text-[10px] text-secondary mb-2 uppercase font-bold">Claude 3.5</div>
                        <div className="h-2 w-3/4 bg-secondary/20 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
