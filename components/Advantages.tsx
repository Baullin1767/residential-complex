import { advantages } from "@/data/advantages";
import AnimatedSection from "./AnimatedSection";

export default function Advantages() {
  return (
    <AnimatedSection className="py-20 md:py-28">
      <div className="container-pad">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Advantages</p>
            <h2 className="mt-5 max-w-2xl font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
              Services with a private-hotel standard.
            </h2>
          </div>
          <p className="max-w-md leading-8 text-aurelia-muted">
            Every shared space is planned to make daily life smoother, quieter
            and more secure.
          </p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item) => (
            <article
              key={item.title}
              className="group border border-white/10 bg-white/[0.045] p-7 transition duration-500 hover:-translate-y-2 hover:border-aurelia-gold/45 hover:bg-white/[0.07] hover:shadow-glow"
            >
              <div className="mb-8 inline-flex size-12 items-center justify-center border border-aurelia-gold/35 text-aurelia-gold transition group-hover:bg-aurelia-gold group-hover:text-aurelia-dark">
                <item.icon className="size-5" />
              </div>
              <h3 className="font-display text-3xl font-semibold text-aurelia-ivory">
                {item.title}
              </h3>
              <p className="mt-4 leading-7 text-aurelia-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
