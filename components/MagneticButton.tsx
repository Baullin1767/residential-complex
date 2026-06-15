"use client";

import { motion } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";

type SharedProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
};

type MagneticButtonProps =
  | (SharedProps & { href: string; type?: never })
  | (SharedProps & { href?: undefined; type?: "button" | "submit" | "reset" });

const variants = {
  primary:
    "bg-aurelia-gold text-aurelia-dark shadow-glow hover:bg-[#d6b56d]",
  secondary:
    "border border-aurelia-gold/45 bg-white/5 text-aurelia-ivory hover:border-aurelia-gold hover:bg-white/10",
  ghost:
    "border border-white/10 bg-white/[0.03] text-aurelia-ivory hover:border-white/24 hover:bg-white/[0.07]",
};

export default function MagneticButton(props: MagneticButtonProps) {
  const { children, variant = "primary", className = "" } = props;
  const classes = `focus-ring inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] transition ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    const { href, onClick } = props;
    return (
      <motion.a
        href={href}
        whileHover={{ y: -3, scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        className={classes}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement>}
      >
        {children}
      </motion.a>
    );
  }

  const { type = "button", onClick } = props;
  return (
    <motion.button
      type={type}
      whileHover={{ y: -3, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      className={classes}
      onClick={onClick as MouseEventHandler<HTMLButtonElement>}
    >
      {children}
    </motion.button>
  );
}
