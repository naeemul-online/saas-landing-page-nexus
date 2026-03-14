"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  href,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  };

  const variants = {
    primary:
      "bg-accent text-white shadow-glow-sm hover:bg-accent-light hover:shadow-glow active:scale-[0.98]",
    secondary:
      "bg-surface border border-border text-white/80 hover:text-white hover:border-accent/40 hover:bg-muted active:scale-[0.98]",
    ghost: "text-white/60 hover:text-white hover:bg-white/5 active:scale-[0.98]",
  };

  const cls = cn(base, sizes[size], variants[variant], className);

  const Tag = href ? "a" : "button";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex"
    >
      <Tag className={cls} onClick={onClick} href={href}>
        {children}
      </Tag>
    </motion.div>
  );
}
