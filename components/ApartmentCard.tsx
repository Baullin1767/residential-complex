import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Apartment } from "@/data/apartments";
import MagneticButton from "./MagneticButton";

type ApartmentCardProps = {
  apartment: Apartment;
};

export default function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <article className="group overflow-hidden border border-white/10 bg-white/[0.045] shadow-premium transition duration-500 hover:-translate-y-2 hover:border-aurelia-gold/45 hover:bg-white/[0.07]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={apartment.image}
          alt={`${apartment.type} interior`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-aurelia-dark/72 via-transparent to-transparent" />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-3xl font-semibold text-aurelia-ivory">
              {apartment.type}
            </h3>
            <p className="mt-1 text-sm uppercase tracking-[0.18em] text-aurelia-gold">
              {apartment.area}
            </p>
          </div>
          <ArrowUpRight className="mt-1 size-5 text-aurelia-gold transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <p className="mt-5 min-h-16 text-sm leading-7 text-aurelia-muted">
          {apartment.description}
        </p>
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-aurelia-beige">{apartment.price}</p>
          <MagneticButton href="#contact" variant="ghost" className="min-h-10 px-4 py-2 text-xs">
            View details
          </MagneticButton>
        </div>
      </div>
    </article>
  );
}
