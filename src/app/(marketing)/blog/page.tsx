import { getBlogPosts } from "@/lib/data";

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main className="py-10">
      <section className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Blog
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Tips for leak prevention &amp; waterproofing
          </h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Articles and advice on keeping your bathroom and balcony dry,
            preventing leaks, and understanding waterproofing options.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl bg-slate-950/60 p-5 ring-1 ring-slate-800 transition hover:-translate-y-1 hover:ring-emerald-400/80"
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                {post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString()
                  : ""}
              </p>
              <h2 className="mt-1 text-sm font-semibold text-white">
                {post.title}
              </h2>
              {post.excerpt ? (
                <p className="mt-2 text-sm text-slate-300">{post.excerpt}</p>
              ) : null}
              <a
                href={`/blog/${post.slug}`}
                className="mt-3 inline-flex text-xs font-semibold text-emerald-300 hover:text-emerald-200"
              >
                Read article →
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

