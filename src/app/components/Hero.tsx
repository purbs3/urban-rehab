import HeroForm from "./HeroForm";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-navy-900 overflow-hidden pt-24">
      {/* ─── Background layers ─── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial glow top-right */}
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-gradient-to-bl from-gold-400/[0.07] via-gold-500/[0.03] to-transparent rounded-full blur-3xl" />
        {/* Radial glow bottom-left */}
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-navy-600/25 to-transparent rounded-full blur-3xl" />
        {/* Center subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gold-500/[0.02] rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* ─── Main content ─── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ─── Left: Copy (7 cols) ─── */}
          <div className="lg:col-span-7 fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-gold-400/[0.08] border border-gold-400/20 rounded-full mb-8 shimmer-gold">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
              <span className="text-gold-300 text-xs font-bold tracking-[0.15em] uppercase">
                Patna&apos;s #1 Advanced Rehab Centre
              </span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold font-serif leading-[1.08] mb-7 tracking-tight">
              <span className="text-white block">Premium Care.</span>
              <span className="text-gold-gradient block mt-1">Anywhere.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-navy-200/90 leading-relaxed mb-10 max-w-[540px]">
              Expert Physiotherapy &amp; Advanced Rehabilitation in Patna — delivered at your{" "}
              <span className="text-white font-semibold">Home</span>, in our{" "}
              <span className="text-white font-semibold">Clinic</span>, or via{" "}
              <span className="text-white font-semibold">Video Call</span>. Clinical excellence, zero compromise.
            </p>

            {/* ─── Stats row ─── */}
            <div className="flex flex-wrap gap-x-10 gap-y-4 mb-10">
              {[
                { value: "5,000+", label: "Lives Restored" },
                { value: "15+", label: "Expert Therapists" },
                { value: "4.9", label: "Google Rating", star: true },
              ].map((stat) => (
                <div key={stat.label} className="count-in">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-gold-400 font-serif tracking-tight">
                      {stat.value}
                    </span>
                    {stat.star && <span className="text-gold-400 text-lg">★</span>}
                  </div>
                  <span className="text-navy-300/80 text-xs font-medium tracking-wide uppercase mt-1 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* ─── Trust row ─── */}
            <div className="flex items-center gap-5 flex-wrap">
              <span className="text-navy-500 text-[11px] font-bold tracking-[0.2em] uppercase">
                Trusted by
              </span>
              {["Turf Arena", "NPRC Global", "Bihar Athletes"].map((name, i) => (
                <span key={name} className="flex items-center gap-3">
                  <span className="px-3 py-1.5 bg-navy-800/60 border border-navy-700/40 rounded-lg text-navy-300 text-xs font-semibold">
                    {name}
                  </span>
                  {i < 2 && <span className="w-px h-4 bg-navy-700/40 hidden sm:block" />}
                </span>
              ))}
            </div>
          </div>

          {/* ─── Right: Form (5 cols) ─── */}
          <div className="lg:col-span-5 fade-in-up" style={{ animationDelay: "0.15s" }}>
            <HeroForm />
          </div>
        </div>
      </div>

      {/* ─── Bottom wave divider ─── */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
          <path
            d="M0 100L60 88C120 76 240 52 360 44C480 36 600 44 720 52C840 60 960 68 1080 64C1200 60 1320 44 1380 36L1440 28V100H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
