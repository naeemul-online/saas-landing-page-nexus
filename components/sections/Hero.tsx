"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(124,106,247,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(124,106,247,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 ">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-accent/10 text-accent-light border border-accent/20 tracking-wide ">
              <Sparkles className="w-3 h-3" />
              Introducing Nexus 2.0 — AI orchestration reimagined
              <ArrowRight className="w-3 h-3" />
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] mb-6"
          >
            <span className="text-white">Your workflow,</span>
            <br />
            <span className="text-gradient">supercharged by AI</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg md:text-xl text-white/45 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Nexus connects your entire stack, automates repetitive tasks, and
            surfaces intelligent insights — so your team can focus on what
            actually matters.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto">
              Start for free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto gap-2.5"
            >
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                <Play className="w-3 h-3 fill-white text-white ml-0.5" />
              </span>
              Watch demo
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 flex flex-col items-center gap-3"
          >
            <div className="flex -space-x-2">
              {[
                "bg-violet-500",
                "bg-blue-500",
                "bg-emerald-500",
                "bg-orange-500",
                "bg-pink-500",
              ].map((color, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full ${color} border-2 border-background flex items-center justify-center text-xs font-bold text-white`}
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <p className="text-sm text-white/35">
              <span className="text-white/60 font-medium">4,200+</span> teams
              already shipping faster
            </p>
          </motion.div>
        </div>

        {/* Floating badges */}

        {/* Left Floating Cards */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-3"
        >
          {[
            { label: "10x faster", sub: "than manual workflows", delay: 0 },
            { label: "2.4M tasks", sub: "automated this month", delay: 1 },
          ].map((item) => (
            <motion.div
              key={item.label}
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 6,
                ease: "easeInOut",
                repeat: Infinity,
                delay: item.delay,
              }}
              className="glass border border-white/8 rounded-xl px-4 py-3"
            >
              <div className="text-xs font-semibold text-white/80">
                {item.label}
              </div>
              <div className="text-xs text-white/35">{item.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Floating Cards */}

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-3"
        >
          {[
            { label: "10x faster", sub: "than manual workflows", delay: 0 },
            { label: "2.4M tasks", sub: "automated this month", delay: 1 },
          ].map((item) => (
            <motion.div
              key={item.label}
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 6,
                ease: "easeInOut",
                repeat: Infinity,
                delay: item.delay,
              }}
              className="glass border border-white/8 rounded-xl px-4 py-3"
            >
              <div className="text-xs font-semibold text-white/80">
                {item.label}
              </div>
              <div className="text-xs text-white/35">{item.sub}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
