import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPosts, blogCategories } from "@/data/blog";
import { breadcrumbSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Garage Advice & MOT Tips",
  description:
    "Expert MOT advice, vehicle maintenance tips, and garage guidance from D & R Services in Arley, Coventry.",
  path: "/blog",
  keywords: ["MOT advice", "vehicle maintenance", "garage tips Coventry"],
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <section className="bg-brand-900 py-14 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h1 className="text-4xl font-bold md:text-5xl">Garage Advice & MOT Tips</h1>
          <p className="mt-5 max-w-2xl text-lg text-brand-100">
            Practical guidance on MOT testing, vehicle maintenance, seasonal car care, and
            choosing a trusted local garage.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-10 flex flex-wrap gap-2">
            {blogCategories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800"
              >
                {category}
              </span>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {post.category}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-brand-900">
                  <Link href={`/blog/${post.slug}`} className="hover:text-brand-700">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <time dateTime={post.datePublished}>
                    {new Date(post.datePublished).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <span>{post.readingTime} min read</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export const revalidate = 86400;
