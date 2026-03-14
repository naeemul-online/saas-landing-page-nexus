"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/15 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Border glow card */}
          <div className="relative rounded-3xl p-px bg-gradient-to-b from-accent/30 via-accent/10 to-transparent">
            <div className="rounded-3xl bg-surface/80 backdrop-blur-xl px-8 py-16 md:py-20">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent-light border border-accent/20 tracking-wide mb-6">
                <Sparkles className="w-3 h-3" />
                14-day free trial. No credit card.
              </span>

              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gradient leading-tight mb-5">
                Start automating
                <br />
                in the next 5 minutes
              </h2>

              <p className="text-white/45 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                Join 4,200+ teams who use Nexus to ship faster, break fewer
                things, and reclaim their time from repetitive work.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg">
                  Get started for free
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="lg">
                  Talk to sales
                </Button>
              </div>

              {/* Trust row */}
              <div className="mt-10 pt-8 border-t border-white/5 flex flex-wrap items-center justify-center gap-6 text-xs text-white/30">
                {[
                  "✓ No credit card required",
                  "✓ SOC 2 certified",
                  "✓ Cancel anytime",
                  "✓ 99.9% uptime SLA",
                ].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
