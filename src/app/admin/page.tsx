import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [leadsCount, servicesCount, testimonialsCount] = await Promise.all([
    prisma.lead.count(),
    prisma.service.count(),
    prisma.testimonial.count(),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-semibold text-white">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3 text-sm">
        <div className="rounded-2xl bg-slate-900/70 p-4 ring-1 ring-slate-800">
          <p className="text-xs text-slate-400">Total leads</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-300">
            {leadsCount}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 p-4 ring-1 ring-slate-800">
          <p className="text-xs text-slate-400">Services</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-300">
            {servicesCount}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 p-4 ring-1 ring-slate-800">
          <p className="text-xs text-slate-400">Testimonials</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-300">
            {testimonialsCount}
          </p>
        </div>
      </div>
    </div>
  );
}

