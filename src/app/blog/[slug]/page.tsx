import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CallButton } from "@/components/shared/CallButton";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { articleSchema, breadcrumbSchema } from "@/lib/json-ld";
import { createPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  return createPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: [post.category, "garage Coventry", "MOT advice"],
  });
}

function renderMarkdownContent(content: string) {
  return content.split("\n\n").map((block) => {
    if (block.startsWith("## ")) {
      return (
        <h2
          key={block.slice(0, 30)}
          className="mt-8 text-2xl font-bold text-brand-900 first:mt-0"
        >
          {block.replace("## ", "")}
        </h2>
      );
    }
    return (
      <p key={block.slice(0, 30)} className="mt-4 leading-relaxed text-slate-600">
        {block}
      </p>
    );
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleSchema({
            title: post.title,
            description: post.description,
            path: `/blog/${post.slug}`,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            category: post.category,
          }),
        ]}
      />
      <article>
        <header className="bg-brand-900 py-14 text-white md:py-20">
          <div className="mx-auto max-w-3xl px-4 md:px-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-200">
              {post.category}
            </p>
            <h1 className="mt-3 text-4xl font-bold md:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg text-brand-100">{post.description}</p>
            <div className="mt-6 flex gap-4 text-sm text-brand-200">
              <time dateTime={post.datePublished}>
                {new Date(post.datePublished).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <span>{post.readingTime} min read</span>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
          <div className="prose prose-slate max-w-none">{renderMarkdownContent(post.content)}</div>
          <div className="mt-12 rounded-xl border border-brand-100 bg-brand-50 p-6">
            <h2 className="text-lg font-semibold text-brand-900">Need Garage Help?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Contact D & R Services for MOT testing, servicing, and repairs in Arley and Coventry.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <CallButton />
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-md border border-brand-200 bg-white px-5 text-sm font-semibold text-brand-800 hover:bg-brand-50"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <p className="mt-8">
            <Link href="/blog" className="text-sm font-semibold text-brand-700 hover:underline">
              ← Back to Blog
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}

export const revalidate = 86400;
