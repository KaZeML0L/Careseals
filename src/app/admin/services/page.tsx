"use client";

import { useEffect, useState } from "react";

type Service = {
  id: number;
  name: string;
  slug: string;
  summary: string | null;
  startingPrice: number | null;
  priceUnit: string | null;
  order: number;
  isFeatured: boolean;
  categoryId: number;
};

type Category = {
  id: number;
  name: string;
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Service | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/services");
    const data = await res.json();
    setServices(data.services);
    setCategories(data.categories);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  async function handleSave(formData: FormData) {
    const body = {
      id: editing?.id,
      name: formData.get("name"),
      slug: formData.get("slug"),
      summary: formData.get("summary"),
      startingPrice: formData.get("startingPrice")
        ? Number(formData.get("startingPrice"))
        : null,
      priceUnit: formData.get("priceUnit"),
      categoryId: Number(formData.get("categoryId")),
      order: formData.get("order") ? Number(formData.get("order")) : 0,
      isFeatured: formData.get("isFeatured") === "on",
    };
    await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setEditing(null);
    await load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this service?")) return;
    await fetch("/api/admin/services", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await load();
  }

  return (
    <div className="space-y-6 text-sm">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-white">Services</h1>
        <button
          onClick={() =>
            setEditing({
              id: 0,
              name: "",
              slug: "",
              summary: "",
              startingPrice: null,
              priceUnit: "",
              order: services.length + 1,
              isFeatured: false,
              categoryId: categories[0]?.id ?? 0,
            })
          }
          className="rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-semibold text-slate-950"
        >
          New service
        </button>
      </div>

      {loading ? (
        <p className="text-slate-300">Loading…</p>
      ) : (
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-left text-slate-400">
              <th className="px-2 py-2">Name</th>
              <th className="px-2 py-2">Slug</th>
              <th className="px-2 py-2">Category</th>
              <th className="px-2 py-2">Price</th>
              <th className="px-2 py-2">Featured</th>
              <th className="px-2 py-2" />
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="border-b border-slate-900">
                <td className="px-2 py-2">{service.name}</td>
                <td className="px-2 py-2 text-slate-400">{service.slug}</td>
                <td className="px-2 py-2">
                  {categories.find((c) => c.id === service.categoryId)?.name}
                </td>
                <td className="px-2 py-2">
                  {service.startingPrice
                    ? `From $${service.startingPrice}`
                    : ""}
                  {service.priceUnit ? ` ${service.priceUnit}` : ""}
                </td>
                <td className="px-2 py-2">
                  {service.isFeatured ? "Yes" : ""}
                </td>
                <td className="px-2 py-2 text-right">
                  <button
                    onClick={() => setEditing(service)}
                    className="mr-2 text-emerald-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="text-red-300"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editing && (
        <form
          className="mt-4 space-y-3 rounded-2xl bg-slate-900/80 p-4 ring-1 ring-slate-800"
          action={async (formData) => {
            "use server";
          }}
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget as HTMLFormElement);
            await handleSave(formData);
          }}
        >
          <h2 className="text-sm font-semibold text-white">
            {editing.id ? "Edit service" : "New service"}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                Name
              </label>
              <input
                name="name"
                defaultValue={editing.name}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-2 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                Slug
              </label>
              <input
                name="slug"
                defaultValue={editing.slug}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-2 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                Category
              </label>
              <select
                name="categoryId"
                defaultValue={editing.categoryId}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-2 py-1.5 text-xs"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                Starting price
              </label>
              <input
                name="startingPrice"
                type="number"
                defaultValue={editing.startingPrice ?? undefined}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-2 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                Price unit
              </label>
              <input
                name="priceUnit"
                defaultValue={editing.priceUnit ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-2 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                Order
              </label>
              <input
                name="order"
                type="number"
                defaultValue={editing.order}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-2 py-1.5 text-xs"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-300">
              Summary
            </label>
            <textarea
              name="summary"
              defaultValue={editing.summary ?? ""}
              rows={3}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-2 py-1.5 text-xs"
            />
          </div>
          <label className="flex items-center gap-2 text-[11px] text-slate-300">
            <input
              type="checkbox"
              name="isFeatured"
              defaultChecked={editing.isFeatured}
            />
            Featured on home page
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full border border-slate-600 px-4 py-1.5 text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-semibold text-slate-950"
            >
              Save
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

