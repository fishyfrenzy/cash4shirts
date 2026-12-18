import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSortedBlogPosts } from "@/data/blog-posts";

export default function BlogSection() {
  const latestPosts = getSortedBlogPosts().slice(0, 3);

  return (
    <section className="section bg-white" id="blog-section">
      <div className="container-wide">
        <div className="flex items-center justify-between mb-10 gap-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy">
            Latest from the Blog
          </h2>
          <Link
            href="/blog"
            className="text-money font-semibold flex items-center gap-2 hover:gap-3 transition-all no-underline whitespace-nowrap"
          >
            View All Posts
            <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
            <article key={post.slug} className="group">
              <Link href={`/blog/${post.slug}`} className="no-underline block">
                {post.featuredImage ? (
                  <div className="aspect-video rounded-xl overflow-hidden mb-4 bg-navy/5 border border-navy/10 group-hover:shadow-md transition-shadow">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="aspect-video rounded-xl mb-4 p-5 bg-gradient-to-br from-navy to-navy/85 text-white flex flex-col justify-between group-hover:shadow-md transition-shadow">
                    <span className="self-start px-3 py-1 bg-money text-white text-xs font-bold uppercase tracking-wider rounded-full">
                      {post.category}
                    </span>
                    <p className="font-serif font-bold text-lg text-cream line-clamp-2">
                      {post.title}
                    </p>
                  </div>
                )}

                <span className="text-money font-medium text-sm">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold text-navy mt-2 group-hover:text-money transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-navy/70 text-base mt-2 line-clamp-2">
                  {post.excerpt}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
