"use client";

import { useMemo, useState } from "react";
import AnimatedSection from "./AnimatedSection";

const euro = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export default function Calculator() {
  const [price, setPrice] = useState(470000);
  const [downPayment, setDownPayment] = useState(30);
  const [term, setTerm] = useState(20);
  const [rate, setRate] = useState(4.5);

  const values = useMemo(() => {
    const down = price * (downPayment / 100);
    const loan = price - down;
    const monthlyRate = rate / 100 / 12;
    const months = term * 12;
    const monthly =
      monthlyRate === 0
        ? loan / months
        : (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
    return { down, loan, monthly };
  }, [downPayment, price, rate, term]);

  return (
    <AnimatedSection className="py-24 md:py-32">
      <div className="container-pad grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="section-kicker">Mortgage estimate</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
            Plan your private purchase.
          </h2>
          <p className="mt-7 text-lg leading-8 text-aurelia-muted">
            Explore an indicative monthly payment before a personal consultation
            with our advisor.
          </p>
        </div>
        <div className="glass p-6 md:p-9">
          <div className="grid gap-8">
            <label className="grid gap-3">
              <span className="flex justify-between text-sm font-semibold text-aurelia-beige">
                Apartment price <strong>{euro.format(price)}</strong>
              </span>
              <input className="range-premium" type="range" min="180000" max="1200000" step="10000" value={price} onChange={(event) => setPrice(Number(event.target.value))} />
            </label>
            <label className="grid gap-3">
              <span className="flex justify-between text-sm font-semibold text-aurelia-beige">
                Down payment <strong>{downPayment}%</strong>
              </span>
              <input className="range-premium" type="range" min="10" max="70" step="5" value={downPayment} onChange={(event) => setDownPayment(Number(event.target.value))} />
            </label>
            <label className="grid gap-3">
              <span className="flex justify-between text-sm font-semibold text-aurelia-beige">
                Term <strong>{term} years</strong>
              </span>
              <input className="range-premium" type="range" min="5" max="30" step="1" value={term} onChange={(event) => setTerm(Number(event.target.value))} />
            </label>
            <label className="grid gap-3">
              <span className="text-sm font-semibold text-aurelia-beige">Interest rate</span>
              <input
                className="focus-ring min-h-12 border border-white/10 bg-aurelia-dark/50 px-4 text-aurelia-ivory"
                type="number"
                min="0"
                step="0.1"
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
              />
            </label>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {[
              ["Apartment price", euro.format(price)],
              ["Down payment", euro.format(values.down)],
              ["Loan amount", euro.format(values.loan)],
              ["Monthly payment", euro.format(values.monthly)],
            ].map(([label, value]) => (
              <div key={label} className="border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-aurelia-muted">{label}</p>
                <p className="mt-3 font-display text-3xl font-semibold text-aurelia-ivory">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
