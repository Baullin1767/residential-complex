"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MagneticButton from "./MagneticButton";

const stats = ["128 apartments", "32 floors", "2026 completion", "24/7 concierge"];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      >
        <Image
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2200&q=90"
          alt="Luxury residential tower at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-aurelia-dark via-aurelia-dark/78 to-aurelia-dark/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-aurelia-dark via-transparent to-aurelia-dark/30" />
      <div className="absolute left-[8%] top-[22%] h-60 w-60 rounded-full bg-aurelia-gold/20 blur-[110px]" />
      <div className="absolute bottom-[18%] right-[12%] h-72 w-72 rounded-full bg-aurelia-beige/10 blur-[130px]" />

      <div className="container-pad relative z-10 flex min-h-screen items-end pb-12 pt-32 md:items-center md:pb-0">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="section-kicker"
          >
            Premium residential complex in the heart of the city
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12 }}
            className="mt-7 max-w-4xl font-display text-6xl font-semibold leading-[0.92] text-aurelia-ivory md:text-8xl lg:text-[7.8rem]"
          >
            Live above the rhythm of the city
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-aurelia-beige/90 md:text-xl"
          >
            A private collection of refined apartments with panoramic views,
            quiet courtyards and hotel-level service.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton href="#apartments">Choose an apartment</MagneticButton>
            <MagneticButton href="#about" variant="secondary">
              Explore the residence
            </MagneticButton>
          </motion.div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.58 + index * 0.08 }}
                className="glass px-5 py-4"
              >
                <p className="font-display text-2xl font-semibold text-aurelia-ivory">{stat}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
