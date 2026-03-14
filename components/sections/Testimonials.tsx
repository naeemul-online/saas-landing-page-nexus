"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Section";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Nexus cut our deployment coordination time by 80%. What used to be a 2-hour Slack thread is now a 2-second automated workflow.",
    author: "Sarah Chen",
    role: "Engineering Lead",
    company: "Vercel",
    avatar: "SC",
    color: "bg-violet-600",
  },
  {
    quote:
      "I was skeptical about another automation tool, but Nexus actually gets our workflow. The AI suggestions alone are worth the subscription.",
    author: "Marcus Reid",
    role: "CTO",
    company: "Linear",
    avatar: "MR",
    color: "bg-blue-600",
  },
  {
    quote:
      "We automated 90% of our customer onboarding process in a single afternoon. No code, just natural language. Wild.",
    author: "Priya Anand",
    role: "Head of Product",
    company: "Notion",
    avatar: "PA",
    color: "bg-emerald-600",
  },
  {
    quote:
      "The observability is unreal. We can see every automation step, replay failures, and debug in seconds. Our on-call rotation has never been calmer.",
    author: "Tom Blackwell",
    role: "Platform Engineer",
    company: "Stripe",
    avatar: "TB",
    color: "bg-orange-600",
  },
  {
    quote:
      "Nexus is what Zapier should have been. Native AI, real-time logs, and it actually handles edge cases without randomly breaking.",
    author: "Anya Rossi",
    role: "Fullstack Dev",
    company: "Figma",
    avatar: "AR",
    color: "bg-pink-600",
  },
  {
    quote:
      "The ROI was obvious in week one. We eliminated 3 internal tools and reduced our SaaS spend by 30% — while shipping 2x faster.",
    author: "Dev Patel",
    role: "VP Engineering",
    company: "Retool",
    avatar: "DP",
    color: "bg-cyan-600",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="Loved by engineering teams"
          description="Don't take our word for it. Hear from the teams who ship with Nexus every day."
        />

        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="break-inside-avoid bg-surface border border-border rounded-2xl p-5 relative overflow-hidden group"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

              <Quote className="w-6 h-6 text-accent/30 mb-3" />

              <p className="text-sm text-white/60 leading-relaxed mb-5">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">
                    {t.author}
                  </div>
                  <div className="text-xs text-white/35">
                    {t.role} @ {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
