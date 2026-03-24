export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 text-xs font-bold text-slate-950">
              CS
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-slate-50">Care Seal</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-300">
                Leak Repair &amp; Waterproofing
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-5 text-xs font-medium text-slate-200 md:flex">
            <a href="/" className="hover:text-emerald-300">
              Home
            </a>
            <a href="/about" className="hover:text-emerald-300">
              About
            </a>
            <a href="/services" className="hover:text-emerald-300">
              Services
            </a>
            <a href="/locations" className="hover:text-emerald-300">
              Locations
            </a>
            <a href="/gallery" className="hover:text-emerald-300">
              Gallery
            </a>
            <a href="/blog" className="hover:text-emerald-300">
              Blog
            </a>
            <a href="/contact" className="hover:text-emerald-300">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="tel:0404151151"
              className="hidden rounded-full bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-emerald-500/30 hover:bg-emerald-300 md:inline-flex"
            >
              0404 151 151
            </a>
            <a
              href="/contact#quote"
              className="rounded-full border border-emerald-400/70 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-400/10"
            >
              Free Quote
            </a>
          </div>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="mt-10 border-t border-slate-800/80 bg-slate-950/90">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-slate-400">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-slate-100">
                Zenith Centre 821 Pacific Hwy, Chatswood NSW 2067
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@careseal.com.au"
                  className="text-emerald-300 hover:underline"
                >
                  info@careseal.com.au
                </a>{" "}
                · Phone:{" "}
                <a
                  href="tel:0404151151"
                  className="text-emerald-300 hover:underline"
                >
                  0404 151 151
                </a>
              </p>
            </div>
            <p className="text-slate-500">
              © {new Date().getFullYear()} Care Seal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

