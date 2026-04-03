import React from "react";
import { Zap, Code, MessageCircle, Link, Globe } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="py-10 border-t border-border dark:border-white/5 bg-[rgb(var(--background))] transition-colors duration-500">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <Zap className="h-9 w-9 text-primary fill-primary/10" />
            <span className="text-2xl font-black tracking-tighter text-gradient">
              ZENTRIX
            </span>
          </div>
          <p className="text-neutral font-medium leading-relaxed">
            The developer-first AI engine for building mission-critical multimodal
            workflows. Connect your APIs, ship faster.
          </p>
          <div className="flex gap-4">
            {[Code, MessageCircle, Link].map((Icon, i) => (
              <a key={i} href="#" className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-primary/10 hover:text-primary transition-all text-neutral border border-transparent hover:border-primary/20">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-widest mb-8 text-neutral opacity-60">Engine</h4>
          <ul className="space-y-4 text-sm font-bold text-neutral hover:text-foreground">
            <li><a href="#features" className="hover:text-primary transition-colors">Playground</a></li>
            <li><a href="#showcase" className="hover:text-primary transition-colors">Comparison</a></li>
            <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
            <li><a href="#how-it-works" className="hover:text-primary transition-colors">Workflows</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-widest mb-8 text-neutral opacity-60">Company</h4>
          <ul className="space-y-4 text-sm font-bold text-neutral hover:text-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">changelog</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
          </ul>
        </div>

        <div className="p-8 rounded-3xl bg-muted/50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
          <h4 className="text-sm font-black uppercase tracking-widest mb-4 text-foreground">Stay Synchronized</h4>
          <p className="text-xs text-neutral mb-6 font-medium">Get the latest on model updates and playground features.</p>
          <div className="flex gap-2">
            <input type="text" placeholder="alex@zentrix.ai" className="bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 text-xs w-full outline-primary text-foreground" />
            <button className="p-2 bg-primary text-white rounded-xl">
              <Zap size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 mt-24 pt-8 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs font-bold text-neutral tracking-tight uppercase opacity-50">© 2026 ZENTRIX AI. BUILT FOR THE INTELLIGENT WEB.</p>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-500">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            ALL SYSTEMS OPERATIONAL
          </div>
          <div className="h-4 w-px bg-gray-200 dark:bg-white/10" />
          <Globe className="h-4 w-4 text-neutral opacity-50" />
        </div>
      </div>
    </footer>
  );
};


