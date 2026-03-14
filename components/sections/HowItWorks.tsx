"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Section";
import { Link2, Wand2, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Connect your tools",
    description:
      "Link your existing stack in minutes. Nexus natively supports Slack, GitHub, Linear, Notion, Jira, Salesforce, and 400+ more — no complex setup required.",
    visual: (
      <div className="flex flex-wrap gap-2">
        {["GitHub", "Slack", "Linear", "Notion", "Jira", "Figma"].map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 bg-white/5 border border-white/8 rounded-lg text-xs text-white/50"
          >
            {t}
          </span>
        ))}
      </div>
    ),
  },
  {
    number: "02",
    icon: Wand2,
    title: "Define with natural language",
    description:
      "Describe what you want in plain English. Nexus AI interprets your intent, maps it to your connected tools, and generates the automation logic automatically.",
    visual: (
      <div className="bg-black/30 border border-white/8 rounded-xl p-4 font-mono text-xs text-white/50 leading-relaxed">
        <span className="text-accent-light">&gt; </span>
        <span className="text-white/70">
          &quot;When a GitHub PR is merged, notify #deploys in Slack, create a
          Linear issue, and update the Notion changelog.&quot;
        </span>
        <br />
        <span className="text-emerald-400 mt-2 block">
          ✓ Workflow created — 3 steps configured
        </span>
      </div>
    ),
  },
  {
    number: "03",
    icon: Rocket,
    title: "Ship and iterate",
    description:
      "Deploy with one click. Monitor every run in real-time, get instant alerts on failures, and improve with AI-powered suggestions based on your team's patterns.",
    visual: (
      <div className="space-y-2">
        {[
          { label: "PR merged → Slack", status: "ok", time: "2ms" },
          { label: "Slack → Linear", status: "ok", time: "8ms" },
          { label: "Linear → Notion", status: "ok", time: "5ms" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between px-3 py-2 bg-white/3 border border-white/6 rounded-lg"
          >
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs text-white/50">{item.label}</span>
            </div>
            <span className="text-xs text-white/25">{item.time}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 relative">
      {/* Side glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="How it works"
          title="From idea to automation in minutes"
          description="No PhD required. Nexus is designed for engineers and non-engineers alike."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 w-6 h-px bg-gradient-to-r from-white/10 to-transparent translate-x-6" />
                )}

                <div className="bg-surface border border-border rounded-2xl p-6 h-full">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-accent-light" />
                    </div>
                    <span className="text-4xl font-bold text-white/5 select-none">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/45 leading-relaxed mb-5">
                    {step.description}
                  </p>

                  {step.visual}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
