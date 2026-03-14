"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Section";
import { CheckCircle2, Circle, Clock } from "lucide-react";

const tasks = [
  {
    name: "PR #847 merged → Notify Slack",
    status: "done",
    time: "2s ago",
    tag: "GitHub",
  },
  {
    name: "Deploy staging → Update status page",
    status: "running",
    time: "just now",
    tag: "Deploy",
  },
  {
    name: "Customer signup → CRM + onboarding",
    status: "done",
    time: "5m ago",
    tag: "CRM",
  },
  {
    name: "Sprint planning → Create Linear board",
    status: "pending",
    time: "queued",
    tag: "Linear",
  },
  {
    name: "Weekly digest → Slack #team",
    status: "done",
    time: "1h ago",
    tag: "Slack",
  },
];

const metrics = [
  { label: "Runs today", value: "2,847", trend: "+12%" },
  { label: "Success rate", value: "99.8%", trend: "+0.2%" },
  { label: "Time saved", value: "34h", trend: "+8%" },
];

export function ProductPreview() {
  return (
    <section id="preview" className="py-24 md:py-32 relative">
      {/* Top glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Product preview"
          title="Built for the way you work"
          description="A dashboard that gives you full visibility into every workflow — live."
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 relative"
        >
          {/* Outer glow border */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent/20 via-transparent to-transparent" />

          {/* Dashboard mock */}
          <div className="relative bg-surface border border-border rounded-2xl overflow-hidden">
            {/* Titlebar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-black/20">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="mx-auto flex items-center gap-2 px-4 py-1 bg-white/5 rounded-lg text-xs text-white/30">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                app.nexus.ai/dashboard
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[420px]">
              {/* Sidebar */}
              <div className="hidden lg:block border-r border-border p-4">
                <p className="text-xs text-white/25 uppercase tracking-widest mb-4">
                  Workflows
                </p>
                {[
                  "All automations",
                  "GitHub",
                  "Communication",
                  "CRM",
                  "Deployments",
                ].map((item, i) => (
                  <div
                    key={item}
                    className={`px-3 py-2 rounded-lg text-sm cursor-default mb-1 ${
                      i === 0
                        ? "bg-accent/10 text-accent-light"
                        : "text-white/35 hover:text-white/60 hover:bg-white/3"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div className="lg:col-span-2 p-5">
                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {metrics.map((m) => (
                    <div
                      key={m.label}
                      className="bg-black/20 border border-white/5 rounded-xl p-3"
                    >
                      <div className="text-xl font-semibold text-white">
                        {m.value}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/30">{m.label}</span>
                        <span className="text-xs text-emerald-400">
                          {m.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Task list */}
                <p className="text-xs text-white/25 uppercase tracking-widest mb-3">
                  Recent runs
                </p>
                <div className="space-y-2">
                  {tasks.map((task, i) => (
                    <motion.div
                      key={task.name}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                      className="flex items-center gap-3 px-3 py-2.5 bg-white/2 border border-white/5 rounded-xl"
                    >
                      {task.status === "done" && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {task.status === "running" && (
                        <div className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin shrink-0" />
                      )}
                      {task.status === "pending" && (
                        <Clock className="w-4 h-4 text-white/20 shrink-0" />
                      )}
                      <span className="text-sm text-white/60 flex-1 truncate">
                        {task.name}
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-white/5 rounded text-white/30">
                        {task.tag}
                      </span>
                      <span className="text-xs text-white/20 shrink-0 hidden sm:block">
                        {task.time}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
