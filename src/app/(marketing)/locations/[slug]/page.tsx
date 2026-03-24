import { getLocationBySlug } from "@/lib/data";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function LocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const location = await getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return (
    <main className="py-10">
      <section className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-4 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
            {location.type || "Service Area"}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {location.areaName}
          </h1>
          {location.city ? (
            <p className="text-sm text-slate-300">{location.city}</p>
          ) : null}
        </header>
        <div className="space-y-4 text-sm text-slate-300">
          {location.description ? (
            <p className="whitespace-pre-line">{location.description}</p>
          ) : (
            <p>
              Care Seal provides expert shower and balcony leak repair,
              waterproofing, and regrouting services in this area, with fast
              turnaround and no tile removal in most cases.
            </p>
          )}
          <p>
            To book an inspection or request a quote in this area, call{" "}
            <a href="tel:0404151151" className="text-emerald-300">
              0404 151 151
            </a>{" "}
            or{" "}
            <a href="/contact#quote" className="text-emerald-300">
              use our online quote form
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}

