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

export default function BlogIndexPage() {
  return (
    <>
      <Header />
      <main className="blog-page">
        <div className="blog-page__wrap">
          <header className="blog-header">
            <h1>Blog</h1>
            <p>
              Guides, checklists, and renovation advice for Ontario property owners.
            </p>
          </header>

          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article key={post.slug} className="blog-card">
                {post.image && (
                  <Link href={`/blog/${post.slug}`} className="blog-card__media">
                    <img
                      src={post.image}
                      alt={post.imageAlt || post.title}
                    />
                  </Link>
                )}

                <div className="blog-card__body">
                  <time dateTime={post.publishedAt} className="blog-card__date">
                    {post.publishedAt}
                  </time>

                  <h2 className="blog-card__title">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="blog-card__excerpt">{post.excerpt}</p>

                  <Link href={`/blog/${post.slug}`} className="blog-card__link">
                    Read article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
}
