export default function AboutPage() {
  return (
    <main className="py-10">
      <section className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
            About Us
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Welcome to Care Seal – Your trusted partner for leak repair &
            waterproofing
          </h1>
        </header>
        <div className="space-y-4 text-sm text-slate-300">
          <p>
            Since 2007, Care Seal has specialised in repairing leaking showers
            and balconies across Sydney. Our focus is on permanent repairs,
            regrouting, and waterproofing solutions that protect your home
            without the cost and disruption of removing tiles.
          </p>
          <p>
            From diagnosing complex leaks to restoring tired bathrooms and
            balconies, our technicians take pride in clean workmanship, honest
            advice, and reliable results backed by long-term guarantees.
          </p>
        </div>
      </section>
    </main>
  );
}

