import AnimatedSection from "./AnimatedSection";

const steps = [
  "Private consultation",
  "Apartment selection",
  "Legal and financial review",
  "Contract and handover",
];

export default function Process() {
  return (
    <AnimatedSection className="py-24 md:py-32">
      <div className="container-pad">
        <div className="max-w-3xl">
          <p className="section-kicker">Purchase process</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-tight text-aurelia-ivory md:text-7xl">
            Clear steps, discreet support.
          </h2>
        </div>
        <div className="relative mt-16 grid gap-5 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-aurelia-gold/55 to-transparent lg:block" />
          {steps.map((step, index) => (
            <article key={step} className="glass relative p-7">
              <div className="mb-8 inline-flex size-16 items-center justify-center border border-aurelia-gold bg-aurelia-dark font-display text-3xl font-semibold text-aurelia-gold">
                {index + 1}
              </div>
              <h3 className="font-display text-3xl font-semibold text-aurelia-ivory">{step}</h3>
              <p className="mt-4 leading-7 text-aurelia-muted">
                {index === 0 &&
                  "We learn your priorities and prepare a private presentation tailored to your lifestyle."}
                {index === 1 &&
                  "Your advisor curates layouts, views and price ranges that match your brief."}
                {index === 2 &&
                  "Documents, financing scenarios and ownership details are reviewed with specialists."}
                {index === 3 &&
                  "The agreement is signed and the handover path is scheduled with dedicated support."}
              </p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
