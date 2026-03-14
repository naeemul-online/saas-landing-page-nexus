"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/Section";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How is Nexus different from Zapier or Make?",
    a: "Nexus is built AI-first, meaning workflows are created and improved by AI — not just by clicking blocks. We also provide enterprise-grade observability, real-time execution, and native support for code-heavy workflows that traditional tools can't handle.",
  },
  {
    q: "Do I need to know how to code to use Nexus?",
    a: "Not at all. Nexus is designed so non-technical users can build powerful workflows with natural language. For engineers, we also expose a full SDK and code blocks for custom logic.",
  },
  {
    q: "What integrations are supported?",
    a: "Nexus natively integrates with 400+ tools including GitHub, Slack, Linear, Jira, Notion, Salesforce, Stripe, Hubspot, and every major cloud platform. We also support custom webhooks and REST APIs for anything not on the list.",
  },
  {
    q: "How does the 14-day trial work?",
    a: "All paid plans come with a 14-day free trial. No credit card required to start. At the end of the trial, you can choose a plan or your account will revert to the free Starter tier — no data is deleted.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Nexus is SOC 2 Type II certified. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We never store the content of your workflow payloads — only metadata and execution logs.",
  },
  {
    q: "Can I self-host Nexus?",
    a: "Self-hosting is available on our Enterprise plan. We provide a Docker-based deployment with full support. Contact our sales team for pricing and setup assistance.",
  },
  {
    q: "What is the SLA for the Pro and Enterprise plans?",
    a: "Pro plans include a 99.5% uptime SLA. Enterprise plans include a 99.9% uptime SLA with dedicated infrastructure and a committed response time of under 1 hour for P1 incidents.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="FAQ"
          title="Questions, answered"
          description="Everything you need to know. Can't find what you're looking for? Chat with our team."
        />

        <div className="mt-12 space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={cn(
                "border rounded-xl overflow-hidden transition-colors duration-200",
                open === i
                  ? "border-accent/30 bg-accent/5"
                  : "border-border bg-surface"
              )}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={open === i}
              >
                <span
                  className={cn(
                    "text-sm font-medium transition-colors",
                    open === i ? "text-white" : "text-white/60"
                  )}
                >
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "shrink-0 transition-colors",
                    open === i ? "text-accent-light" : "text-white/25"
                  )}
                >
                  <Plus className="w-4 h-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="px-5 pb-5 text-sm text-white/45 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
