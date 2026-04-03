import React from "react";
import { motion } from "framer-motion";
import { Check, Zap, Rocket, Crown } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "0",
    description: "Perfect for hackers and early-stage experimentation.",
    features: [
      "Access to 5+ Base Models",
      "1,000 Free Monthly Tokens",
      "Unified API Access",
      "Public Playground",
      "Community Support",
    ],
    cta: "Start for Free",
    icon: <Zap className="h-6 w-6 text-primary" />,
    popular: false,
  },
  {
    name: "Developer",
    price: "29",
    description: "Built for scaling AI apps with advanced observability.",
    features: [
      "Everything in Starter",
      "Access to ALL Premium Models",
      "500,000 Monthly Tokens",
      "Side-by-Side Benchmarking",
      "Priority API Routing",
      "Email Support",
    ],
    cta: "Go Pro Now",
    icon: <Crown className="h-6 w-6 text-secondary" />,
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Critical infrastructure for teams building at scale.",
    features: [
      "Everything in Developer",
      "Unlimited Token Pass-through",
      "Dedicated Model Fine-tuning",
      "Custom Data Buffers",
      "SLA & Compliance",
      "24/7 Dedicated Support",
    ],
    cta: "Contact Sales",
    icon: <Rocket className="h-6 w-6 text-emerald-500" />,
    popular: false,
  },
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 relative overflow-hidden bg-mesh">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-7xl font-black tracking-tight mb-8"
          >
            Predictable <span className="text-gradient">Pricing.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-neutral font-medium"
          >
            Start for free and scale as you grow. No hidden fees, just simple usage-based tiers.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`pricing-card ${
                plan.popular ? "border-primary/40 ring-4 ring-primary/5" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 py-1.5 px-6 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-bl-2xl">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center mb-6">
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-black mb-2 tracking-tight text-foreground">{plan.name}</h3>
                <p className="text-sm text-neutral font-medium leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black tracking-tighter text-foreground">
                    {plan.price === "Custom" ? "" : "$"}
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span className="text-neutral font-bold">/mo</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-sm font-bold text-neutral">
                    <Check className="h-5 w-5 text-emerald-500 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-2xl text-lg font-black transition-all ${
                  plan.popular
                    ? "bg-primary text-white shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)]"
                    : "bg-gray-100 dark:bg-white/5 text-foreground hover:bg-gray-200 dark:hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
