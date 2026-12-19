import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts, getPostBySlug } from "@/content/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

function renderTextWithLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      const [, label, href] = match;
      const isExternal = href.startsWith("http");

      if (isExternal) {
        return (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        );
      }

      return (
        <Link key={index} href={href}>
          {label}
        </Link>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `https://homsify.ca/blog/${post.slug}/`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = post.image;
  const featuredImageAlt = post.imageAlt || post.title;

  return (
    <>
      <header className="post-header-bar">
        <div className="post-header-bar__inner">
          <Link href="/" className="post-brand">
            homsify
          </Link>

          <nav className="post-nav" aria-label="Blog navigation">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
          </nav>
        </div>
      </header>

      <main className="post-page">
        <div className="post-page__wrap">
          <article>
            <header className="post-header">
              <div className="post-meta">
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </div>
              <h1 className="post-title">{post.title}</h1>
            </header>

            {featuredImage && (
              <figure className="post-cover">
                <img src={featuredImage} alt={featuredImageAlt} />
              </figure>
            )}

            <div className="post-content">
              {post.sections.map((section, index) => (
                <section key={index}>
                  {section.heading && (() => {
                  const Tag = section.headingLevel ?? "h2"; 
                  return <Tag>{section.heading}</Tag>;
                })()}

                  {section.paragraphs?.map((paragraph, pIdx) => (
                    <p key={`p-${pIdx}`}>{renderTextWithLinks(paragraph)}</p>
                  ))}

                  {section.orderedList && (
                    <ol>
                      {section.orderedList.map((item, itemIdx) => (
                        <li key={`ol-${itemIdx}`}>{renderTextWithLinks(item)}</li>
                      ))}
                    </ol>
                  )}

                  {section.bulletList && (
                    <ul>
                      {section.bulletList.map((item, itemIdx) => (
                        <li key={`ul-${itemIdx}`}>{renderTextWithLinks(item)}</li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <table>
                      <thead>
                        <tr>
                          {section.table.headers.map((header, hIdx) => (
                            <th key={`th-${hIdx}`}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={`tr-${rIdx}`}>
                            {row.map((cell, cIdx) => (
                              <td key={`td-${cIdx}`}>
                                {renderTextWithLinks(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {section.afterParagraphs?.map((paragraph, pIdx) => (
                    <p key={`ap-${pIdx}`}>{renderTextWithLinks(paragraph)}</p>
                  ))}
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
