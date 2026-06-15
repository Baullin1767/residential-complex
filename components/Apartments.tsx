"use client";

import { AnimatePresence, motion } from "framer-motion";
import ApartmentCard from "./ApartmentCard";
import AnimatedSection from "./AnimatedSection";
import { apartments, type ApartmentCategory } from "@/data/apartments";
import { useState } from "react";

const tabs: Array<"All" | ApartmentCategory> = [
  "All",
  "Studio",
  "2 Rooms",
  "Family",
  "Penthouse",
];

export default function Apartments() {
  const [active, setActive] = useState<(typeof tabs)[number]>("All");
  const filtered =
    active === "All" ? apartments : apartments.filter((item) => item.category === active);

  return (
    <AnimatedSection id="apartments" className="py-24 md:py-32">
      <div className="container-pad">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">Apartments</p>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
              A private collection for different ways of living.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Apartment filters">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active === tab}
                onClick={() => setActive(tab)}
                className={`focus-ring min-h-11 border px-5 text-sm font-semibold transition ${
                  active === tab
                    ? "border-aurelia-gold bg-aurelia-gold text-aurelia-dark"
                    : "border-white/10 bg-white/[0.04] text-aurelia-muted hover:border-aurelia-gold/50 hover:text-aurelia-ivory"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((apartment) => (
              <motion.div
                layout
                key={apartment.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.35 }}
              >
                <ApartmentCard apartment={apartment} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
