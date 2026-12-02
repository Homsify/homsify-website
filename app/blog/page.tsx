import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog & Guides | Homsify",
  description:
    "Practical renovation guides, contractor checklists, and home improvement tips for Ontario homeowners and businesses.",
  alternates: {
    canonical: "https://homsify.ca/blog/",
  },
};

export default function BlogPage() {
  return (
    <>
      <Header showNav="{false}"/>
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="mb-12 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Blog</h1>
          <p className="mt-3 text-lg text-neutral-600">
            Guides, checklists, and renovation advice for Ontario property owners.
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                {post.image && (
                  <Link href={`/blog/${post.slug}`} className="block overflow-hidden bg-neutral-100">
                    <img
                      src={post.image}
                      alt={post.imageAlt || post.title}
                      className="h-52 w-full object-cover transition duration-300 hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                )}

                <div className="p-6">
                  <time
                    dateTime={post.publishedAt}
                    className="text-xs font-medium uppercase tracking-wider text-neutral-500"
                  >
                    {post.publishedAt}
                  </time>
                  <h2 className="mt-2 text-xl font-semibold leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-sm font-semibold underline underline-offset-4"
                >
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
