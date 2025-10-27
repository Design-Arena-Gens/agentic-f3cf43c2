export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-brand-500 blur-[120px]" />
      </div>
      <div className="container-responsive py-24 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl sm:text-6xl font-bold tracking-tight text-white">
          Exploring the cosmos to advance human knowledge.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
          From lunar gateways to deep-space probes, AstraSpace leads missions that
          push the limits of science, engineering, and imagination.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="/missions"
            className="rounded-md bg-white text-black px-5 py-2.5 text-sm font-semibold hover:bg-zinc-100"
          >
            View Missions
          </a>
          <a
            href="/about"
            className="rounded-md border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
