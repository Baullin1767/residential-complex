"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import MagneticButton from "./MagneticButton";

const links = [
  { label: "About", href: "#about" },
  { label: "Apartments", href: "#apartments" },
  { label: "Gallery", href: "#gallery" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 160],
    ["rgba(11, 17, 28, 0.18)", "rgba(11, 17, 28, 0.84)"],
  );
  const borderColor = useTransform(
    scrollY,
    [0, 160],
    ["rgba(246, 241, 232, 0.08)", "rgba(246, 241, 232, 0.16)"],
  );

  return (
    <motion.header
      style={{ background, borderColor }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-2xl"
    >
      <div className="container-pad flex h-20 items-center justify-between">
        <a href="#" className="focus-ring font-display text-3xl font-bold tracking-[0.18em] text-aurelia-ivory">
          AURELIA
        </a>
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring text-sm font-semibold text-aurelia-muted transition hover:text-aurelia-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <MagneticButton href="#contact" className="min-h-11 px-5 py-2 text-xs">
            Book a private tour
          </MagneticButton>
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex size-11 items-center justify-center border border-white/10 bg-white/5 text-aurelia-ivory lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 top-20 z-40 bg-aurelia-dark/98 px-6 py-10 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-7" aria-label="Mobile navigation">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="focus-ring border-b border-white/10 pb-5 font-display text-4xl text-aurelia-ivory"
                >
                  {link.label}
                </motion.a>
              ))}
              <MagneticButton href="#contact" onClick={() => setOpen(false)} className="mt-4 w-full">
                Book a private tour
              </MagneticButton>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
