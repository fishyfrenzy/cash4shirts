import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema } from "@/components/seo/PageSchemas";
import { getSortedBlogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Blog - Vintage T-Shirt Identification & Valuation Guides",
  description:
    "Expert guides on identifying 1970s–1990s Harley-Davidson and concert tees, checking single-stitch hems, testing for dry rot, and valuing estate collections.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const posts = getSortedBlogPosts();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <Header />

      <main className="min-h-screen bg-cream">
        {/* Hero */}
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              The Vintage Tee Blog
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Expert guides on identifying, authenticating, and selling vintage
              1970s–1990s Harley-Davidson and band t-shirts.
            </p>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="section">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                >
                  <Link href={`/blog/${post.slug}`} className="no-underline block">
                    {post.featuredImage ? (
                      <div className="aspect-video overflow-hidden bg-navy/5">
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video p-6 bg-gradient-to-br from-navy via-navy to-money/80 text-white flex flex-col justify-between">
                        <span className="self-start px-3 py-1 bg-white/15 text-cream text-xs font-bold uppercase tracking-wider rounded-full">
                          {post.category}
                        </span>
                        <span className="font-serif text-xl font-bold text-cream line-clamp-2">
                          {post.title}
                        </span>
                      </div>
                    )}
                  </Link>

                  <div className="p-6 flex-1 flex flex-col">
                    <span className="inline-block self-start px-3 py-1 bg-money/10 text-money-dark text-sm font-medium rounded-full mb-3">
                      {post.category}
                    </span>

                    <h2 className="text-xl font-bold text-navy mb-2 line-clamp-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-money transition-colors no-underline"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-navy/70 mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-navy/50">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {post.readTime}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 mt-4 text-money font-semibold hover:gap-3 transition-all no-underline"
                    >
                      Read Article
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section bg-white">
          <div className="container-narrow text-center">
            <h2 className="text-3xl font-serif font-bold text-navy mb-4">
              Ready to Sell Your Vintage Tees?
            </h2>
            <p className="text-xl text-navy/70 mb-8">
              Get a free cash offer in 2 minutes &mdash; local pickup in
              Indiana &amp; Florida or free prepaid shipping nationwide.
            </p>
            <QuoteTriggerButton size="lg">
              Get Your Free Quote
            </QuoteTriggerButton>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
