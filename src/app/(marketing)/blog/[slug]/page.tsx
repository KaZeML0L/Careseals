import { getBlogPostBySlug } from "@/lib/data";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  return (
    <main className="py-10">
      <article className="rounded-3xl bg-slate-900/60 p-8 ring-1 ring-slate-800">
        <header className="mb-6 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-300">
            {post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString()
              : ""}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {post.title}
          </h1>
        </header>
        <div className="prose prose-invert max-w-none text-sm text-slate-200">
          <p>{post.content}</p>
        </div>
      </article>
    </main>
  );
}

