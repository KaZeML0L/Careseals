import { getLocations } from "@/lib/data";

export default async function LocationsPage() {
  const locations = await getLocations();

  return (
    <main className="py-10">
      <section className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Locations
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Leak Repair &amp; Waterproofing Across Sydney
          </h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Care Seal services bathrooms, balconies, and kitchens across Sydney,
            with specialist teams for the North Shore, Northern Beaches, and
            more.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {locations.map((location) => (
            <a
              key={location.id}
              href={`/locations/${location.slug}`}
              className="rounded-2xl bg-slate-950/60 p-4 text-sm text-slate-200 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-emerald-400/80"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                {location.type}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {location.areaName}
              </p>
              {location.city ? (
                <p className="text-xs text-slate-400">{location.city}</p>
              ) : null}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

