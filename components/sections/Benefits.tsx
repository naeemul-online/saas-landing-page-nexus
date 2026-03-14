"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Section";
import { TrendingUp, Clock, Users, DollarSign } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    stat: "34 hrs",
    label: "saved per team, per week",
    description:
      "Teams using Nexus reclaim an average of 34 engineering hours weekly that were previously spent on manual, repetitive task management.",
  },
  {
    icon: TrendingUp,
    stat: "3.2×",
    label: "faster time to deploy",
    description:
      "Automated CI/CD triggers, status updates, and cross-team notifications reduce deployment pipeline coordination from days to hours.",
  },
  {
    icon: Users,
    stat: "91%",
    label: "team adoption in week one",
    description:
      "With natural language workflows and zero-code setup, entire teams are fully onboarded in their first week — without training sessions.",
  },
  {
    icon: DollarSign,
    stat: "$47k",
    label: "avg. annual savings",
    description:
      "By eliminating workflow tooling sprawl and reducing manual overhead, teams save an average of $47,000 per year in operational costs.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-accent/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left copy */}
          <div>
            <SectionHeader
              badge="Results"
              title="Numbers that speak for themselves"
              description="Real impact from real teams. These are the outcomes reported after 90 days of using Nexus."
              centered={false}
            />
          </div>

          {/* Right grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.stat}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="bg-surface border border-border rounded-2xl p-5 relative overflow-hidden group"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4 text-accent-light" />
                  </div>

                  <div className="text-3xl font-bold text-gradient-subtle mb-1">
                    {b.stat}
                  </div>
                  <div className="text-xs text-white/40 mb-3">{b.label}</div>
                  <p className="text-xs text-white/35 leading-relaxed">
                    {b.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
