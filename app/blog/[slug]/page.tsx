import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";

const SITE_URL = "https://www.okonskiperformance.com";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return {
      title: "מאמר לא נמצא | Okonski Performance",
    };
  }

  return {
    title: `${post.title} | Okonski Performance`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      siteName: "Okonski Performance",
      locale: "he_IL",
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["אופק אוקונסקי"],
    },
  };
}

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      keywords: post.keywords.join(", "),
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      inLanguage: "he-IL",
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      author: {
        "@type": "Person",
        name: "אופק אוקונסקי",
        alternateName: "Ofek Okonski",
      },
      publisher: {
        "@type": "Organization",
        name: "Okonski Performance",
        url: SITE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Okonski Performance",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "בלוג ומאמרים",
          item: `${SITE_URL}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: `${SITE_URL}/blog/${post.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="min-h-screen bg-[#F8F9FB] text-[#0E1116]">
        <Navbar />

        <article className="pt-28 pb-16 sm:pt-32 sm:pb-24">
          <header className="bg-[#0E1116] text-[#F4F6F9] py-12 sm:py-16 border-b border-white/[0.08] mb-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-8 text-right">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A7AAB4] mb-4">
                <Link href="/blog" className="hover:text-[#F4F6F9]">
                  חזרה לבלוג
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#F4F6F9] font-medium">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-[#F4F6F9] leading-tight mb-4">
                {post.title}
              </h1>
              <p className="text-base sm:text-lg text-[#A7AAB4] leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          </header>

          <div className="max-w-4xl mx-auto px-4 sm:px-8 text-right">
            <div className="bg-white rounded-xl border border-[#0E1116]/[0.08] p-6 sm:p-10 space-y-8 shadow-[0_2px_12px_rgba(14,17,22,0.03)]">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#0E1116]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base text-[#4B5262] leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              <div className="pt-6 border-t border-[#0E1116]/[0.08] text-xs text-[#4B5262] leading-relaxed">
                המידע במאמר הינו מידע מקצועי כללי ואינו מחליף אבחון או ייעוץ רפואי מוסמך. במקרים המצריכים בירור רפואי תינתן המלצה לפנות לרופא המתאים.
              </div>
            </div>

            {/* Article CTA */}
            <div className="mt-8 rounded-xl bg-[#0E1116] text-[#F4F6F9] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold mb-2">
                  רוצה מענה מותאם אישית באזור השרון והמרכז?
                </h2>
                <p className="text-sm text-[#A7AAB4]">
                  הצטרף לרשימת המתעניינים וקבל עדכון אישי עם פתיחת היומן.
                </p>
              </div>
              <Link href="/#performance-list" className="btn-primary shrink-0">
                <span>הצטרפות לרשימת המתעניינים</span>
                <span>←</span>
              </Link>
            </div>

            {/* Related Articles */}
            <div className="mt-12 pt-8 border-t border-[#0E1116]/[0.08]">
              <h2 className="text-lg sm:text-xl font-semibold text-[#0E1116] mb-6">
                מאמרים נוספים שיעניינו אותך
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="m-card p-6 rounded-xl bg-white border border-[#0E1116]/[0.08] block hover:border-[#2F5E9E]"
                  >
                    <span className="text-xs font-semibold text-[#2F5E9E] block mb-2">
                      {related.category}
                    </span>
                    <h3 className="text-base font-semibold text-[#0E1116] leading-snug mb-2">
                      {related.title}
                    </h3>
                    <span className="text-xs text-[#4B5262]">לקריאה ←</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>

        <Footer />
      </main>
    </>
  );
}
