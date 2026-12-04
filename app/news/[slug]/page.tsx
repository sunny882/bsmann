import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import PortableArticleBody from "@/components/news/PortableArticleBody";
import { getArticleBySlug, getArticleSlugs } from "@/lib/sanity/api";
import { hasImageAsset, urlForImage } from "@/lib/sanity/image";

export const revalidate = 60;

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return { title: "News article not found | BS Mann Trucking Inc" };
  }

  const imageUrl = hasImageAsset(article.coverImage)
    ? urlForImage(article.coverImage).width(1200).height(630).fit("crop").url()
    : undefined;
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;

  return {
    title: `${title} | BS Mann Trucking Inc`,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: article.publishedAt,
      images: imageUrl ? [{ url: imageUrl, alt: article.title }] : undefined,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(
    new Date(date),
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) notFound();

  const coverImageUrl = hasImageAsset(article.coverImage)
    ? urlForImage(article.coverImage)
        .width(1800)
        .height(1000)
        .fit("crop")
        .url()
    : null;

  return (
    <main className="bg-white text-[#1f2238]">
      <article className="mx-auto max-w-5xl px-4 py-14 md:py-20">
        <Link
          href="/news"
          className="text-sm font-medium text-pink-700 underline underline-offset-4"
        >
          ← Back to news
        </Link>
        <header className="mt-10 max-w-4xl">
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em] text-gray-500">
            {article.category?.name && (
              <span className="text-pink-700">{article.category.name}</span>
            )}
            <span>{formatDate(article.publishedAt)}</span>
          </div>
          <h1 className="mt-5 text-4xl font-light leading-tight md:text-6xl">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="mt-6 text-xl leading-relaxed text-gray-600 md:text-2xl">
              {article.excerpt}
            </p>
          )}
        </header>

        {coverImageUrl && (
          <figure className="mt-12">
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
              <Image
                src={coverImageUrl}
                alt={
                  article.imageAlt ||
                  article.coverImage?.alt ||
                  article.title
                }
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
            </div>
            {article.coverImage?.caption && (
              <figcaption className="mt-2 text-sm text-gray-500">
                {article.coverImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        {article.body && article.body.length > 0 && (
          <div className="mx-auto mt-12 max-w-3xl">
            <PortableArticleBody value={article.body} />
          </div>
        )}
      </article>
    </main>
  );
}
