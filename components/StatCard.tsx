type StatCardProps = {
  value: string;
  label?: string;
};

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="border-l border-aurelia-gold/40 pl-5">
      <p className="font-display text-3xl font-semibold leading-none text-aurelia-ivory md:text-4xl">
        {value}
      </p>
      {label ? (
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-aurelia-muted">
          {label}
        </p>
      ) : null}
    </div>
  );
}
