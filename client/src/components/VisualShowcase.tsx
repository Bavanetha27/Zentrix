import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, CheckCircle2, TrendingUp, Clock, Zap } from "lucide-react";

const models = [
  { id: "gpt4", name: "GPT-4o", color: "blue", latency: "1.2s", tokens: "84tk/s" },
  { id: "claude3", name: "Claude 3.5", color: "pink", latency: "0.9s", tokens: "92tk/s" },
  { id: "gemini15", name: "Gemini 1.5", color: "emerald", latency: "0.5s", tokens: "120tk/s" },
];

export const VisualShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState(models[0].id);

  return (
    <section id="showcase" className="py-32 bg-mesh">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight">
              Compare Any Model <span className="text-gradient">In Real-Time.</span>
            </h2>
            <p className="text-xl text-neutral leading-relaxed font-medium">
              Say goodbye to playground-hopping. Zentrix allows you to benchmark 
              latency, costs, and quality across multiple AI providers in a single, 
              unified view.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm">
                 <Clock className="h-6 w-6 text-primary mb-3" />
                 <h4 className="font-bold mb-1 text-foreground">Low Latency</h4>
                 <p className="text-sm text-neutral">Global edge network for sub-millisecond overhead.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm">
                 <TrendingUp className="h-6 w-6 text-secondary mb-3" />
                 <h4 className="font-bold mb-1 text-foreground">Cost Tracking</h4>
                 <p className="text-sm text-neutral">Detailed token usage and billing alerts across providers.</p>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-2xl">
            <div className="rounded-[32px] border border-gray-200 dark:border-white/10 glass shadow-2xl overflow-hidden p-3 transition-colors duration-500">
              <div className="flex items-center justify-between p-4 mb-4 bg-muted/50 dark:bg-black/20 rounded-2xl">
                <div className="flex gap-2 p-1 bg-gray-200/50 dark:bg-white/5 rounded-xl">
                  {models.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setActiveTab(model.id)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                        activeTab === model.id
                          ? "bg-white dark:bg-primary text-foreground dark:text-white shadow-xl"
                          : "text-neutral hover:text-foreground"
                      }`}
                    >
                      {model.name}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3 text-slate-400 dark:text-gray-500">
                   <Zap className="h-4 w-4 hover:text-secondary cursor-pointer transition-colors" />
                   <RefreshCw className="h-4 w-4 hover:text-primary cursor-pointer transition-colors" />
                </div>
              </div>
              
              <div className="p-8 font-mono text-sm leading-relaxed h-[300px] overflow-y-auto bg-white/50 dark:bg-black/30 rounded-2xl border border-gray-100 dark:border-white/5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-6">
                       <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                       <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-widest">Inference Trace Success</span>
                    </div>
                    
                    {activeTab === "gpt4" && (
                      <p className="text-slate-700 dark:text-gray-300">
                        <span className="text-primary font-bold">system:</span> You are a senior Rust engineer.<br/><br/>
                        To optimize for high concurrency, we'll use <span className="text-blue-600 font-bold">Tokio</span> and <span className="text-blue-600 font-bold">Rayon</span>. Let's start by defining a thread-safe message bus using an <span className="text-blue-600">Arc&lt;RwLock&lt;Vec&lt;T&gt;&gt;&gt;</span> pattern...
                      </p>
                    )}
                    
                    {activeTab === "claude3" && (
                      <p className="text-slate-700 dark:text-gray-300">
                        <span className="text-secondary font-bold">system:</span> You are a senior Rust engineer.<br/><br/>
                        For maximum throughput, I recommend an actor-based model using <span className="text-pink-500 font-bold">Actix</span>. We can minimize contention by partitioning state across multiple threads and using lock-free data structures where possible...
                      </p>
                    )}
                    
                    {activeTab === "gemini15" && (
                      <p className="text-slate-700 dark:text-gray-300">
                        <span className="text-emerald-500 font-bold">system:</span> You are a senior Rust engineer.<br/><br/>
                        The key to concurrency in Rust is leveraging ownership. Use <span className="text-emerald-500 font-bold">mpsc channels</span> for message passing and avoid shared mutable state. Here's how to implement a distributed pool...
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              
              <div className="mt-4 p-4 flex items-center justify-between text-[11px] font-black text-neutral px-6 uppercase tracking-tight">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                   Token Velocity: {models.find(m => m.id === activeTab)?.tokens}
                </div>
                <div className="flex gap-4">
                   <span>Latency: <span className="text-emerald-600 font-black">{models.find(m => m.id === activeTab)?.latency}</span></span>
                   <span>Cost: <span className="text-foreground">$0.0034</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


