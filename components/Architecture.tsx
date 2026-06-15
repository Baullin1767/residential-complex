"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { end: 4.8, suffix: " m", label: "lobby ceiling height", decimals: 1 },
  { end: 360, suffix: "°", label: "panoramic views", decimals: 0 },
  { end: 2500, suffix: " m²", label: "private courtyard", decimals: 0 },
  { end: 180, suffix: "", label: "underground parking spaces", decimals: 0 },
];

function Counter({
  end,
  suffix,
  decimals,
}: {
  end: number;
  suffix: string;
  decimals: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 80;
    const tick = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / total, 3);
      setValue(end * progress);
      if (frame < total) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [end, inView]);

  return (
    <span ref={ref}>
      {value.toLocaleString("en-US", {
        maximumFractionDigits: decimals,
        minimumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

export default function Architecture() {
  return (
    <AnimatedSection className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-aurelia-navy/70" />
      <div className="container-pad relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="section-kicker">Architecture</p>
            <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
              Stone, glass and silence at city scale.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-aurelia-muted">
            The building pairs a sculptural facade with deeply practical planning:
            generous ceiling heights, protected arrivals and shared spaces that
            feel calm at every hour.
          </p>
        </div>
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          <div className="relative min-h-[480px] overflow-hidden border border-white/10 lg:col-span-2">
            <Image
              src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=90"
              alt="Refined stone lobby interior"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aurelia-dark/65 to-transparent" />
          </div>
          <div className="grid gap-5">
            <div className="relative min-h-[230px] overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=85"
                alt="Modern residential facade"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="glass p-7">
              <div className="gold-line mb-7" />
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <motion.div key={stat.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    <p className="font-display text-3xl font-semibold text-aurelia-ivory">
                      <Counter end={stat.end} suffix={stat.suffix} decimals={stat.decimals} />
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-aurelia-muted">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
