import "../globals.css";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="hidden w-60 flex-col border-r border-slate-800 bg-slate-950/95 px-4 py-6 text-xs sm:flex">
        <div className="mb-6">
          <p className="text-sm font-semibold text-white">Care Seal Admin</p>
          <p className="text-[11px] text-slate-400">
            Manage website content &amp; leads
          </p>
        </div>
        <nav className="space-y-2">
          <a href="/admin" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Dashboard
          </a>
          <a href="/admin/services" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Services
          </a>
          <a href="/admin/locations" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Locations
          </a>
          <a href="/admin/testimonials" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Testimonials
          </a>
          <a href="/admin/blog" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Blog
          </a>
          <a href="/admin/gallery" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Gallery
          </a>
          <a href="/admin/leads" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Leads
          </a>
          <a href="/admin/settings" className="block rounded-lg px-2 py-1.5 hover:bg-slate-900">
            Site settings
          </a>
        </nav>
      </aside>
      <main className="flex-1 px-4 py-6">{children}</main>
    </div>
  );
}

