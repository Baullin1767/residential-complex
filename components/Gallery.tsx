"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { gallery, type GalleryItem } from "@/data/gallery";

export default function Gallery() {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <AnimatedSection id="gallery" className="py-24 md:py-32">
      <div className="container-pad">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker">Gallery</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
            Moments from a quieter city life.
          </h2>
        </div>
        <div className="mt-14 grid auto-rows-[260px] gap-4 md:grid-cols-4">
          {gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item)}
              className={`focus-ring group relative overflow-hidden border border-white/10 text-left ${
                index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aurelia-dark/78 via-aurelia-dark/10 to-transparent opacity-80 transition group-hover:opacity-100" />
              <span className="absolute bottom-5 left-5 font-display text-3xl font-semibold text-aurelia-ivory">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-aurelia-dark/92 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
          >
            <button
              type="button"
              aria-label="Close gallery image"
              onClick={() => setActive(null)}
              className="focus-ring absolute right-5 top-5 z-10 inline-flex size-12 items-center justify-center border border-white/15 bg-white/10 text-aurelia-ivory"
            >
              <X className="size-5" />
            </button>
            <motion.div
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              className="relative h-[78vh] w-full max-w-6xl overflow-hidden border border-white/10"
            >
              <Image src={active.image} alt={active.caption} fill sizes="90vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-aurelia-dark/85 to-transparent p-8">
                <p className="font-display text-4xl font-semibold text-aurelia-ivory">{active.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </AnimatedSection>
  );
}
