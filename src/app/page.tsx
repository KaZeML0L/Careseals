import Image from "next/image";

export default function Home() {
  return (
    <main className="py-10">
      {/* Hero */}
      <section className="grid gap-10 rounded-3xl bg-slate-900/60 px-8 py-12 shadow-xl ring-1 ring-slate-800 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Sydney&apos;s Leak Repair Specialists
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Expert Shower &amp; Balcony Leak Repair Services in Sydney
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Stop water damage before it starts. Permanent leak repair,
            regrouting, and waterproofing for bathrooms and balconies{" "}
            <span className="font-semibold text-emerald-300">
              without removing tiles
            </span>
            , backed by long-term guarantees.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="tel:0404151151"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-300"
            >
              Call Now: 0404 151 151
            </a>
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full border border-slate-500/60 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-400 hover:text-emerald-300"
            >
              Request Free Quote
            </a>
          </div>

          <dl className="mt-6 grid gap-6 text-sm text-slate-300 sm:grid-cols-3">
            <div>
              <dt className="font-medium text-slate-100">Since 2007</dt>
              <dd>Over 15 years trusted in Sydney</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-100">Client Satisfaction</dt>
              <dd>Hundreds of happy homeowners</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-100">Projects Completed</dt>
              <dd>Bathroom &amp; balcony leaks fixed</dd>
            </div>
          </dl>
        </div>

        <div className="relative h-72 w-full md:h-96">
          {/* Replace this image with the actual Care Seal hero image in /public */}
          <Image
            src="/images/hero-bathroom.jpg"
            alt="Technician sealing a shower to stop leaks"
            fill
            className="rounded-3xl object-cover shadow-2xl shadow-slate-950/80 ring-1 ring-slate-700/60"
            priority
          />
          <div className="pointer-events-none absolute -bottom-4 left-6 rounded-2xl bg-slate-950/80 px-4 py-3 text-xs text-slate-100 ring-1 ring-slate-700/80 backdrop-blur">
            <p className="font-semibold">No tile removal needed</p>
            <p className="text-slate-300">
              Most showers sealed and waterproofed in just a few hours.
            </p>
          </div>
        </div>
      </section>

      {/* Services summary */}
      <section className="mt-12 space-y-8">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Our Services
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Premium Leak Repair &amp; Prevention Services
            </h2>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="group rounded-2xl bg-slate-900/70 p-6 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-emerald-400/80">
            <h3 className="text-sm font-semibold text-white">
              Bathroom Leak Repair &amp; Sealing
            </h3>
            <p className="mt-1 text-xs font-medium text-emerald-300">
              From $285
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Permanent solutions for shower base, walls, screens, basins, and
              bathtubs with expert sealing, caulking, epoxy, and grout work.
            </p>
          </article>

          <article className="group rounded-2xl bg-slate-900/70 p-6 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-emerald-400/80">
            <h3 className="text-sm font-semibold text-white">
              Balcony Waterproofing &amp; Sealing
            </h3>
            <p className="mt-1 text-xs font-medium text-emerald-300">
              From $125 / m²
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Durable epoxy and grout sealing systems to stop balcony leaks and
              protect the structure from long-term water damage.
            </p>
          </article>

          <article className="group rounded-2xl bg-slate-900/70 p-6 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-emerald-400/80">
            <h3 className="text-sm font-semibold text-white">
              Kitchen Tile Sealing &amp; Regrouting
            </h3>
            <p className="mt-1 text-xs font-medium text-emerald-300">
              From $295
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Transform kitchen floors and splashbacks with fresh grout,
              caulking, and epoxy for a clean, hygienic finish.
            </p>
          </article>
        </div>
      </section>

      {/* Process */}
      <section className="mt-12 rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Our Process
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Diagnose, quote, repair, and protect
            </h2>
            <p className="text-sm text-slate-300">
              From the first inspection to the final seal, our technicians
              follow a proven process designed to find the real cause of leaks
              and fix them for good.
            </p>
          </div>
          <ol className="grid gap-4 text-sm text-slate-200 sm:grid-cols-2 md:grid-cols-4">
            <li className="rounded-2xl bg-slate-950/60 p-4 ring-1 ring-slate-800">
              <p className="text-xs font-semibold text-emerald-300">1. Diagnose</p>
              <p className="mt-1 text-slate-300">
                Thorough testing of your shower or balcony to identify every
                cause of leakage.
              </p>
            </li>
            <li className="rounded-2xl bg-slate-950/60 p-4 ring-1 ring-slate-800">
              <p className="text-xs font-semibold text-emerald-300">2. Solutions</p>
              <p className="mt-1 text-slate-300">
                Clear explanation and options for sealing, regrouting, epoxy, or
                waterproofing.
              </p>
            </li>
            <li className="rounded-2xl bg-slate-950/60 p-4 ring-1 ring-slate-800">
              <p className="text-xs font-semibold text-emerald-300">3. Quote</p>
              <p className="mt-1 text-slate-300">
                Transparent, competitive pricing with no charge for unnecessary
                work.
              </p>
            </li>
            <li className="rounded-2xl bg-slate-950/60 p-4 ring-1 ring-slate-800">
              <p className="text-xs font-semibold text-emerald-300">
                4. Get the job done
              </p>
              <p className="mt-1 text-slate-300">
                Work completed cleanly and efficiently, with most areas ready to
                use again in 24 hours.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Quote form anchor (to be wired to Lead API later) */}
      <section id="quote" className="mt-12 mb-10 rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
              Make Appointment
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Request a free quote for your leaking shower or balcony
            </h2>
            <p className="text-sm text-slate-300">
              Share a few details and attach photos of the issue. We&apos;ll
              come back with a fast, accurate quote and available times.
            </p>
          </div>

          <form className="grid gap-4 text-sm text-slate-100">
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-300">
                  Your name *
                </label>
                <input
                  type="text"
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-400/0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/60"
                  placeholder="Tony from Waitara"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-300">
                  Your email *
                </label>
                <input
                  type="email"
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-400/0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/60"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-300">
                  Contact number *
                </label>
                <input
                  type="tel"
                  className="block w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-400/0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/60"
                  placeholder="04XX XXX XXX"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-300">
                  Select service required *
                </label>
                <select className="block w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-400/0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/60">
                  <option>Shower reseal / regrout</option>
                  <option>Balcony reseal / regrout</option>
                  <option>Balcony leaking</option>
                  <option>Shower leaking</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-300">
                Attach photos
              </label>
              <input
                type="file"
                multiple
                className="block w-full rounded-xl border border-dashed border-slate-700 bg-slate-950/40 px-3 py-2 text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-800 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-50 hover:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-300">
                Your message *
              </label>
              <textarea
                rows={4}
                className="block w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 outline-none ring-emerald-400/0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/60"
                placeholder="Tell us about the leak or area that needs attention..."
              />
            </div>

            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-300"
            >
              Send request
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
