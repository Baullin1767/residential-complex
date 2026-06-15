import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    quote:
      "Aurelia felt considered from the first meeting. The building has presence, but the apartment itself is quiet, warm and surprisingly personal.",
    name: "Elena Morozova, entrepreneur",
  },
  {
    quote:
      "For an investment property, the details mattered: location, management, parking and the quality of shared spaces. Aurelia made the decision simple.",
    name: "Daniel Weber, investor",
  },
  {
    quote:
      "The restraint of the materials impressed me most. It avoids spectacle and focuses on proportion, light and the sequence of arrival.",
    name: "Sofia Markovic, architect",
  },
];

export default function Testimonials() {
  return (
    <AnimatedSection className="py-24 md:py-32">
      <div className="container-pad">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Residents and buyers</p>
            <h2 className="mt-5 max-w-2xl font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
              Chosen by people who notice detail.
            </h2>
          </div>
          <div className="gold-line w-full md:w-64" />
        </div>
        <div className="mt-14 flex snap-x gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="glass min-w-[82vw] snap-start p-7 md:min-w-0">
              <p className="font-display text-3xl leading-snug text-aurelia-ivory">
                “{testimonial.quote}”
              </p>
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-aurelia-gold">
                {testimonial.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
