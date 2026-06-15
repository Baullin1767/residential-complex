"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import AnimatedSection from "./AnimatedSection";
import MagneticButton from "./MagneticButton";

type Errors = {
  name?: string;
  contact?: string;
};

export default function Contact() {
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const nextErrors: Errors = {};

    if (!name) nextErrors.name = "Please enter your name.";
    if (!phone && !email) nextErrors.contact = "Please enter a phone number or email.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSuccess(true);
      event.currentTarget.reset();
    }
  }

  return (
    <AnimatedSection id="contact" className="py-24 md:py-32">
      <div className="container-pad overflow-hidden border border-white/10 bg-aurelia-navy/75 shadow-premium">
        <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=90"
              alt="Premium apartment living room"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aurelia-dark/85 via-aurelia-dark/15 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="section-kicker">Private presentation</p>
              <h2 className="mt-4 max-w-xl font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-6xl">
                Schedule a private presentation
              </h2>
              <p className="mt-5 max-w-lg leading-8 text-aurelia-beige">
                Leave your contact details and our advisor will prepare a personal
                selection of apartments for you.
              </p>
            </div>
          </div>
          <div className="p-6 md:p-10">
            {success ? (
              <div className="flex min-h-[520px] flex-col justify-center">
                <p className="section-kicker">Request received</p>
                <h3 className="mt-5 font-display text-5xl font-semibold leading-tight text-aurelia-ivory">
                  Thank you. Our advisor will contact you shortly.
                </h3>
                <p className="mt-6 leading-8 text-aurelia-muted">
                  We will prepare a selection around your preferred layouts, view
                  direction and budget.
                </p>
                <MagneticButton type="button" variant="secondary" onClick={() => setSuccess(false)} className="mt-9 w-fit">
                  Send another request
                </MagneticButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                <div>
                  <label htmlFor="name" className="text-sm font-semibold text-aurelia-beige">
                    Name
                  </label>
                  <input id="name" name="name" className="focus-ring mt-2 min-h-12 w-full border border-white/10 bg-white/[0.04] px-4 text-aurelia-ivory" />
                  {errors.name ? <p className="mt-2 text-sm text-aurelia-gold">{errors.name}</p> : null}
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="text-sm font-semibold text-aurelia-beige">
                      Phone
                    </label>
                    <input id="phone" name="phone" type="tel" className="focus-ring mt-2 min-h-12 w-full border border-white/10 bg-white/[0.04] px-4 text-aurelia-ivory" />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold text-aurelia-beige">
                      Email
                    </label>
                    <input id="email" name="email" type="email" className="focus-ring mt-2 min-h-12 w-full border border-white/10 bg-white/[0.04] px-4 text-aurelia-ivory" />
                  </div>
                </div>
                {errors.contact ? <p className="-mt-2 text-sm text-aurelia-gold">{errors.contact}</p> : null}
                <div>
                  <label htmlFor="type" className="text-sm font-semibold text-aurelia-beige">
                    Preferred apartment type
                  </label>
                  <select id="type" name="type" className="focus-ring mt-2 min-h-12 w-full border border-white/10 bg-aurelia-dark/70 px-4 text-aurelia-ivory">
                    <option>Studio Suite</option>
                    <option>City Apartment</option>
                    <option>Family Residence</option>
                    <option>Penthouse</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-semibold text-aurelia-beige">
                    Message
                  </label>
                  <textarea id="message" name="message" rows={5} className="focus-ring mt-2 w-full resize-none border border-white/10 bg-white/[0.04] px-4 py-3 text-aurelia-ivory" />
                </div>
                <MagneticButton type="submit" className="mt-2 w-full">
                  Book a private tour
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
