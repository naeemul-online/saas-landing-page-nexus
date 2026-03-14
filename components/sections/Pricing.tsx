"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    monthly: 0,
    annual: 0,
    description: "For individuals and tiny teams exploring automation.",
    cta: "Start for free",
    ctaVariant: "secondary" as const,
    popular: false,
    features: [
      { text: "5 active workflows", included: true },
      { text: "1,000 runs / month", included: true },
      { text: "10 integrations", included: true },
      { text: "Community support", included: true },
      { text: "AI workflow builder", included: false },
      { text: "Team collaboration", included: false },
      { text: "Custom integrations", included: false },
      { text: "SLA guarantee", included: false },
    ],
  },
  {
    name: "Pro",
    monthly: 49,
    annual: 39,
    description: "For growing teams who need power and collaboration.",
    cta: "Start free trial",
    ctaVariant: "primary" as const,
    popular: true,
    features: [
      { text: "Unlimited workflows", included: true },
      { text: "100,000 runs / month", included: true },
      { text: "All 400+ integrations", included: true },
      { text: "Priority support", included: true },
      { text: "AI workflow builder", included: true },
      { text: "Team collaboration", included: true },
      { text: "Custom integrations", included: false },
      { text: "SLA guarantee", included: false },
    ],
  },
  {
    name: "Enterprise",
    monthly: 199,
    annual: 159,
    description: "For large orgs needing security, compliance, and scale.",
    cta: "Contact sales",
    ctaVariant: "secondary" as const,
    popular: false,
    features: [
      { text: "Unlimited workflows", included: true },
      { text: "Unlimited runs", included: true },
      { text: "All 400+ integrations", included: true },
      { text: "Dedicated success manager", included: true },
      { text: "AI workflow builder", included: true },
      { text: "Team collaboration", included: true },
      { text: "Custom integrations", included: true },
      { text: "99.9% SLA guarantee", included: true },
    ],
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Pricing"
          title="Simple, transparent pricing"
          description="No hidden fees. No surprises. Cancel anytime."
        />

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <span
            className={cn(
              "text-sm transition-colors",
              !annual ? "text-white" : "text-white/40"
            )}
          >
            Monthly
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className={cn(
              "relative w-12 h-6 rounded-full transition-colors duration-300",
              annual ? "bg-accent" : "bg-muted"
            )}
            aria-label="Toggle billing period"
          >
            <span
              className={cn(
                "absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300",
                annual && "translate-x-6"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm transition-colors flex items-center gap-2",
              annual ? "text-white" : "text-white/40"
            )}
          >
            Annual
            <span className="text-xs px-2 py-0.5 bg-emerald-400/10 text-emerald-400 rounded-full border border-emerald-400/20">
              Save 20%
            </span>
          </span>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "relative rounded-2xl p-6 flex flex-col",
                plan.popular
                  ? "bg-accent/10 border border-accent/30 shadow-glow"
                  : "bg-surface border border-border"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-accent text-white text-xs font-medium rounded-full shadow-glow-sm">
                    Most popular
                  </span>
                </div>
              )}

              {/* Top shimmer for popular */}
              {plan.popular && (
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent rounded-t-2xl" />
              )}

              <div className="mb-6">
                <h3 className="text-sm font-medium text-white/60 mb-1">
                  {plan.name}
                </h3>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-bold text-white">
                    ${annual ? plan.annual : plan.monthly}
                  </span>
                  {plan.monthly > 0 && (
                    <span className="text-white/30 text-sm mb-1">/mo</span>
                  )}
                </div>
                <p className="text-sm text-white/40">{plan.description}</p>
              </div>

              <Button
                variant={plan.ctaVariant}
                className="w-full mb-6"
              >
                {plan.cta}
              </Button>

              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f.text}
                    className="flex items-center gap-3 text-sm"
                  >
                    {f.included ? (
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Minus className="w-4 h-4 text-white/15 shrink-0" />
                    )}
                    <span
                      className={f.included ? "text-white/70" : "text-white/25"}
                    >
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-white/25 mt-8">
          All plans include 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
