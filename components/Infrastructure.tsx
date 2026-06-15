import { MapPin } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const points = [
  "5 minutes to business district",
  "7 minutes to central park",
  "12 minutes to international school",
  "15 minutes to airport road",
  "Restaurants and boutiques nearby",
];

const markers = [
  { left: "22%", top: "30%" },
  { left: "58%", top: "24%" },
  { left: "70%", top: "58%" },
  { left: "35%", top: "68%" },
  { left: "48%", top: "44%" },
];

export default function Infrastructure() {
  return (
    <AnimatedSection id="infrastructure" className="py-24 md:py-32">
      <div className="container-pad grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="section-kicker">Infrastructure</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
            Connected to the city, protected from its noise.
          </h2>
          <p className="mt-7 text-lg leading-8 text-aurelia-muted">
            Aurelia is placed between the business district, cultural avenues and
            green escapes, giving residents a practical address with a private rhythm.
          </p>
          <div className="mt-9 grid gap-4">
            {points.map((point) => (
              <div key={point} className="flex items-center gap-4 border-b border-white/10 pb-4">
                <MapPin className="size-5 text-aurelia-gold" />
                <p className="text-aurelia-beige">{point}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass relative min-h-[520px] overflow-hidden p-8">
          <div className="absolute inset-0 bg-soft-radial opacity-80" />
          <div className="absolute inset-8 opacity-40">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-aurelia-beige/20" />
            <div className="absolute bottom-0 left-1/3 top-0 w-px bg-aurelia-beige/20" />
            <div className="absolute bottom-0 left-2/3 top-0 w-px bg-aurelia-beige/15" />
            <div className="absolute left-0 right-0 top-1/4 h-px bg-aurelia-beige/15" />
            <div className="absolute left-0 right-0 top-3/4 h-px bg-aurelia-beige/15" />
          </div>
          <div className="relative z-10 flex h-full min-h-[456px] flex-col justify-between">
            <div>
              <p className="section-kicker">City map</p>
              <h3 className="mt-4 max-w-sm font-display text-4xl font-semibold text-aurelia-ivory">
                Aurelia marks the calm center.
              </h3>
            </div>
            <div className="relative h-72 border border-white/10 bg-aurelia-dark/45">
              {markers.map((marker, index) => (
                <span
                  key={`${marker.left}-${marker.top}`}
                  className="absolute"
                  style={{ left: marker.left, top: marker.top }}
                >
                  <span className="absolute -left-4 -top-4 size-8 rounded-full bg-aurelia-gold/20 animate-pulse-marker" style={{ animationDelay: `${index * 0.25}s` }} />
                  <span className="absolute -left-1.5 -top-1.5 size-3 rounded-full bg-aurelia-gold shadow-glow" />
                </span>
              ))}
              <div className="absolute left-[44%] top-[39%] border border-aurelia-gold bg-aurelia-gold px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-aurelia-dark">
                AURELIA
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
