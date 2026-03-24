import { getServiceBySlug } from "@/lib/data";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="py-10">
      <section className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
            {service.category.name}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {service.name}
          </h1>
          {service.startingPrice || service.priceUnit ? (
            <p className="text-sm font-medium text-emerald-300">
              {service.startingPrice ? `From $${service.startingPrice}` : null}{" "}
              {service.priceUnit}
            </p>
          ) : null}
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="space-y-4 text-sm text-slate-300">
            {service.description ? (
              <p className="whitespace-pre-line">{service.description}</p>
            ) : (
              <p>
                Detailed description coming soon. This service covers inspection,
                sealing, regrouting, and waterproofing to stop active leaks and
                protect your property from future water damage.
              </p>
            )}
          </div>
          <aside className="space-y-4 rounded-2xl bg-slate-950/60 p-5 ring-1 ring-slate-800">
            <h2 className="text-sm font-semibold text-white">
              Book this service
            </h2>
            <p className="text-xs text-slate-300">
              Call us now or request a free quote online. Most jobs are
              completed within a few hours without removing tiles.
            </p>
            <div className="flex flex-col gap-3 text-xs">
              <a
                href="tel:0404151151"
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-4 py-2 font-semibold text-slate-950 shadow-md shadow-emerald-500/30 hover:bg-emerald-300"
              >
                Call 0404 151 151
              </a>
              <a
                href="/contact#quote"
                className="inline-flex items-center justify-center rounded-full border border-emerald-400/70 px-4 py-2 font-semibold text-emerald-300 hover:bg-emerald-400/10"
              >
                Request free quote
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

