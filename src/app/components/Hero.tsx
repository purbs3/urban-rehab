import HeroForm from "./HeroForm";

const stats = [
  { value: "5,000+", label: "Lives Restored" },
  { value: "15+", label: "Expert Therapists" },
  { value: "4.9", label: "Google Rating", star: true },
];

const partners = ["Turf Arena", "NPRC Global", "Bihar Athletes"];

const heroPhoto =
  "https://images.pexels.com/photos/4506169/pexels-photo-4506169.jpeg?auto=compress&cs=tinysrgb&w=1440";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-navy-700 bg-navy-950 pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-[center_top] opacity-35 lg:bg-[center_40%] lg:opacity-60"
        style={{ backgroundImage: `url("${heroPhoto}")` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/55 via-navy-950/85 to-navy-950 lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/85 lg:to-navy-950/45"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gold-400/25 bg-gold-400/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gold-400"
              />
              Physiotherapy in Patna
            </p>

            <h1
              id="hero-title"
              className="mb-5 font-serif text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"
            >
              <span className="block text-white">Premium Care.</span>
              <span className="text-gold-gradient mt-1 block">Anywhere.</span>
            </h1>

            <p className="mb-7 max-w-lg text-base leading-relaxed text-navy-100 sm:text-lg">
              Expert physiotherapy and advanced rehabilitation in Patna.
              Request a <span className="font-semibold text-white">home visit</span>{" "}
              and our team will contact you to discuss your needs.
            </p>

            <dl className="mb-6 grid max-w-lg grid-cols-3 gap-2 border-y border-white/15 py-4 sm:gap-5">
              {stats.map(({ value, label, star }) => (
                <div key={label} className="flex min-w-0 flex-col-reverse gap-1">
                  <dt className="text-[11px] leading-snug text-navy-100 sm:text-xs">
                    {label}
                  </dt>
                  <dd className="font-serif text-2xl font-bold text-gold-300 tabular-nums sm:text-4xl">
                    {value}
                    {star && (
                      <span aria-hidden="true" className="ml-1 text-sm">
                        ★
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-xs font-semibold text-navy-100">
                Trusted by
              </span>
              {partners.map((name) => (
                <span
                  key={name}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-navy-100"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div
            id="hero-form"
            className="min-w-0 scroll-mt-28 overflow-hidden rounded-3xl border border-gold-400/25 bg-navy-800 shadow-2xl shadow-black/40 lg:col-span-5 lg:scroll-mt-32"
          >
            <HeroForm />
          </div>
        </div>
      </div>
    </section>
  );
}
