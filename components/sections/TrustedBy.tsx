"use client";

import { motion } from "framer-motion";

const logos = [
  "Stripe",
  "Vercel",
  "Linear",
  "Figma",
  "Notion",
  "Retool",
  "Planetscale",
  "Clerk",
];

export function TrustedBy() {
  return (
    <section className="py-16 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs font-medium text-white/25 uppercase tracking-widest mb-8"
        >
          Trusted by world-class teams
        </motion.p>

        {/* Marquee */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex items-center gap-16 whitespace-nowrap w-max"
          >
            {[...logos, ...logos].map((name, i) => (
              <LogoItem key={`${name}-${i}`} name={name} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LogoItem({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 opacity-25 hover:opacity-50 transition-opacity duration-300">
      <div className="w-6 h-6 rounded-md bg-white/20" />
      <span className="text-white font-semibold text-sm tracking-tight">
        {name}
      </span>
    </div>
  );
}
