import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/data/blog";

const SITE_URL = "https://www.okonskiperformance.com";

export const metadata: Metadata = {
  title: "בלוג ומאמרים | ספורטתרפיה, טיפול בכאבים ושיקום | Okonski Performance",
  description:
    "מאמרים ומדריכים מקצועיים מבית Okonski Performance באזור השרון והמרכז: טיפול בכאבים, בעיות אורטופדיות ושריר-שלד, שיקום פציעות ספורט, עיסוי ספורט, דיקור מערבי, כוסות רוח ורפואה משלימה.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "בלוג ומאמרים | Okonski Performance",
    description:
      "תכנים מקצועיים על טיפול בכאבים, שיקום פציעות ספורט, עיסויים, דיקור, כוסות רוח ושיפור תנועה באזור השרון והמרכז.",
    url: `${SITE_URL}/blog`,
    siteName: "Okonski Performance",
    locale: "he_IL",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "בלוג Okonski Performance",
    url: `${SITE_URL}/blog`,
    description:
      "מאמרים ומדריכים על ספורטתרפיה, טיפול בכאבים, בעיות אורטופדיות ושריר-שלד, עיסויים, דיקור וכוסות רוח באזור השרון והמרכז.",
    publisher: {
      "@type": "Organization",
      name: "Okonski Performance",
      url: SITE_URL,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      author: {
        "@type": "Person",
        name: "אופק אוקונסקי",
      },
    })),
  };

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

        {/* Header */}
        <section className="bg-[#0E1116] text-[#F4F6F9] pt-28 pb-16 sm:pt-32 sm:pb-20 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 text-right">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[#A7AAB4] hover:text-[#F4F6F9] mb-6"
            >
              <span>חזרה לעמוד הבית</span>
              <span>←</span>
            </Link>
            <h1 className="text-3xl sm:text-5xl font-semibold text-[#F4F6F9] leading-tight mb-4 max-w-3xl">
              בלוג ומאמרים: כאבים, שיקום ותנועה
            </h1>
            <p className="text-base sm:text-lg text-[#A7AAB4] leading-relaxed max-w-3xl">
              מדריכים מעשיים בנושאי טיפול בכאבים, בעיות אורטופדיות ושריר-שלד, שיקום פציעות ספורט, עיסוי ספורט, דיקור מערבי, כוסות רוח ורפואה משלימה למתאמנים ולאנשי קריירה באזור השרון והמרכז.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-right">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.slug}
                  className="m-card flex flex-col justify-between p-6 sm:p-8 rounded-xl bg-white border border-[#0E1116]/[0.08] shadow-[0_2px_12px_rgba(14,17,22,0.03)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4B5262] mb-3">
                      <span className="font-semibold text-[#2F5E9E]">{post.category}</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h2 className="text-xl font-semibold text-[#0E1116] leading-snug mb-3">
                      <Link href={`/blog/${post.slug}`} className="hover:text-[#2F5E9E]">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#4B5262] leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#0E1116]/[0.08]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-semibold text-[#2F5E9E] hover:text-[#264E86] inline-flex items-center justify-between w-full"
                    >
                      <span>לקריאת המאמר המלא</span>
                      <span>←</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 rounded-xl bg-white border border-[#0E1116]/[0.08] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-right">
              <div className="max-w-2xl">
                <h2 className="text-xl sm:text-2xl font-semibold text-[#0E1116] mb-2">
                  מתמודד עם כאב, עומס או מגבלה בתנועה?
                </h2>
                <p className="text-sm sm:text-base text-[#4B5262] leading-relaxed">
                  הקליניקה נפתחת בקרוב באזור השרון והמרכז. אפשר להשאיר פרטים ברשימת המתעניינים ולקבל עדכון אישי עם פתיחת היומן.
                </p>
              </div>
              <Link href="/#performance-list" className="btn-primary shrink-0">
                <span>הצטרפות לרשימת המתעניינים</span>
                <span>←</span>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
