import { getGalleryItems } from "@/lib/data";

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <main className="py-10">
      <section className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Gallery
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Recent Bathroom &amp; Balcony Projects
          </h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Before and after results from regrouting, waterproofing, and leak
            repair projects across Sydney.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.id}
              className="overflow-hidden rounded-2xl bg-slate-950/60 ring-1 ring-slate-800"
            >
              {/* Image URLs should match assets you add under /public */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageUrl}
                alt={item.title ?? "Gallery item"}
                className="h-52 w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-xs text-slate-200">
                <p className="font-medium">{item.title}</p>
                {item.description ? (
                  <p className="mt-1 text-[11px] text-slate-400">
                    {item.description}
                  </p>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}

