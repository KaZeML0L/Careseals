import { getAllServiceCategories } from "@/lib/data";

export default async function ServicesPage() {
  const categories = await getAllServiceCategories();

  return (
    <main className="py-10">
      <section className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-8 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Services
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Shower, Balcony &amp; Tile Repair Services
          </h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Comprehensive leak repair, waterproofing, and regrouting solutions
            tailored to Sydney bathrooms, balconies, and kitchens.
          </p>
        </header>

        <div className="space-y-10">
          {categories.map((category) => (
            <section key={category.id} className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {category.name}
                </h2>
                {category.shortDescription ? (
                  <p className="mt-1 text-sm text-slate-300">
                    {category.shortDescription}
                  </p>
                ) : null}
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {category.services.map((service) => (
                  <article
                    key={service.id}
                    className="group flex flex-col justify-between rounded-2xl bg-slate-950/60 p-5 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-emerald-400/80"
                  >
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-white">
                        {service.name}
                      </h3>
                      {service.startingPrice || service.priceUnit ? (
                        <p className="text-xs font-medium text-emerald-300">
                          {service.startingPrice
                            ? `From $${service.startingPrice}`
                            : null}{" "}
                          {service.priceUnit}
                        </p>
                      ) : null}
                      {service.summary ? (
                        <p className="text-sm text-slate-300">
                          {service.summary}
                        </p>
                      ) : null}
                    </div>
                    <div className="mt-4">
                      <a
                        href={`/services/${service.slug}`}
                        className="inline-flex text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                      >
                        Learn more →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

