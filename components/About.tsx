import Image from "next/image";
import { Home, Leaf, Smartphone } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    title: "Private courtyard",
    text: "A landscaped interior garden protects residents from the pace of the city.",
    icon: Leaf,
  },
  {
    title: "Smart home",
    text: "Lighting, climate and security are managed through a discreet connected system.",
    icon: Smartphone,
  },
  {
    title: "Wellness floor",
    text: "A resident-only spa, studio and recovery lounge create space for daily rituals.",
    icon: Home,
  },
];

export default function About() {
  return (
    <AnimatedSection id="about" className="py-24 md:py-32">
      <div className="container-pad grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="section-kicker">The residence</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
            Privacy shaped by architecture.
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-8 text-aurelia-muted">
            Aurelia Residence is designed as a quiet vertical estate: refined
            apartments, tactile materials and intelligent technology brought
            together with the discretion of a private members&apos; address.
          </p>
          <p className="mt-5 max-w-xl leading-8 text-aurelia-muted">
            From the stone-lined lobby to the sheltered courtyard, each space is
            composed for comfort, calm and long-term value.
          </p>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden border border-white/10 shadow-premium">
            <Image
              src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1300&q=90"
              alt="Aurelia Residence lobby"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aurelia-dark/55 to-transparent" />
          </div>
          <div className="absolute -bottom-8 left-5 right-5 grid gap-3 md:left-auto md:right-8 md:w-80">
            {features.map((feature) => (
              <div key={feature.title} className="glass flex gap-4 p-4">
                <feature.icon className="mt-1 size-5 shrink-0 text-aurelia-gold" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-aurelia-ivory">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-aurelia-muted">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
