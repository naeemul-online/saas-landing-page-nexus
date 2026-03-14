"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Section";
import {
  Zap,
  GitMerge,
  BarChart3,
  Shield,
  Puzzle,
  BrainCircuit,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-native orchestration",
    description:
      "Let AI understand your intent and automatically route, prioritize, and execute tasks across your entire workflow.",
    gradient: "from-violet-500/20 to-transparent",
    glow: "group-hover:shadow-[0_0_30px_rgba(124,106,247,0.15)]",
    accent: "text-violet-400",
  },
  {
    icon: Zap,
    title: "Sub-second automation",
    description:
      "Trigger complex multi-step workflows in milliseconds. No cold starts, no delays — just instant execution.",
    gradient: "from-yellow-500/15 to-transparent",
    glow: "group-hover:shadow-[0_0_30px_rgba(234,179,8,0.1)]",
    accent: "text-yellow-400",
  },
  {
    icon: GitMerge,
    title: "Universal integrations",
    description:
      "Connect to 400+ tools out of the box. If it has an API, Nexus can talk to it — with zero boilerplate.",
    gradient: "from-blue-500/15 to-transparent",
    glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]",
    accent: "text-blue-400",
  },
  {
    icon: BarChart3,
    title: "Real-time observability",
    description:
      "Watch every workflow run in real time. Full trace logs, latency breakdowns, and anomaly detection built in.",
    gradient: "from-emerald-500/15 to-transparent",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]",
    accent: "text-emerald-400",
  },
  {
    icon: Shield,
    title: "Enterprise security",
    description:
      "SOC 2 Type II certified. End-to-end encryption, SSO, RBAC, and audit logs for every action.",
    gradient: "from-red-500/15 to-transparent",
    glow: "group-hover:shadow-[0_0_30px_rgba(239,68,68,0.1)]",
    accent: "text-red-400",
  },
  {
    icon: Puzzle,
    title: "Composable primitives",
    description:
      "Build once, reuse everywhere. Create custom blocks that your entire team can compose into new workflows.",
    gradient: "from-orange-500/15 to-transparent",
    glow: "group-hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]",
    accent: "text-orange-400",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Features"
          title="Everything you need to move fast"
          description="Nexus gives your team the primitives to automate anything — without the complexity of building it from scratch."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`group relative bg-surface border border-border rounded-2xl p-6 overflow-hidden transition-shadow duration-300 ${feature.glow}`}
    >
      {/* Card gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      />

      {/* Top shimmer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative">
        <div
          className={`w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center mb-5 ${feature.accent}`}
        >
          <Icon className="w-5 h-5" />
        </div>

        <h3 className="text-base font-semibold text-white mb-2">
          {feature.title}
        </h3>
        <p className="text-sm text-white/45 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}
