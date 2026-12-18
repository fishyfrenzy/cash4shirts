import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MarkdownContent from "@/components/blog/MarkdownContent";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import {
  BlogPostingSchema,
  BreadcrumbSchema,
} from "@/components/seo/PageSchemas";
import { blogPosts } from "@/data/blog-posts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: post.featuredImage ? [post.featuredImage] : ["/opengraph-image"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <BlogPostingSchema
        title={post.title}
        description={post.seoDescription || post.excerpt}
        slug={post.slug}
        datePublished={post.date}
        image={post.featuredImage}
        category={post.category}
      />

      <Header />

      <main className="min-h-screen bg-cream">
        {/* Article Header */}
        <section className="bg-navy text-white py-12">
          <div className="container-narrow">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 no-underline"
            >
              <ArrowLeft size={18} />
              Back to Blog
            </Link>

            <span className="inline-block px-3 py-1 bg-money text-white text-sm font-medium rounded-full mb-4 ml-4">
              {post.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-white/70">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {post.readTime}
              </span>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <article className="section">
          <div className="container-narrow">
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-12">
              {post.featuredImage && (
                <div className="aspect-video rounded-xl overflow-hidden mb-8 border border-navy/10">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <MarkdownContent content={post.content} />

              <InlineArticleCTA presetType={post.ctaPreset} />
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
