import Image from "next/image";
import Link from "next/link";

import { hasImageAsset, urlForImage } from "@/lib/sanity/image";
import type { ArticleCard } from "@/lib/sanity/types";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(new Date(date));
}

export default function NewsCard({ article }: { article: ArticleCard }) {
  const imageUrl = hasImageAsset(article.coverImage)
    ? urlForImage(article.coverImage).width(900).height(600).fit("crop").url()
    : null;

  return (
    <article className="group overflow-hidden border border-gray-200 bg-white transition hover:shadow-lg">
      <Link href={`/news/${article.slug}`} className="block">
        <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={article.imageAlt || article.coverImage?.alt || article.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-500">
              BS Mann Trucking Inc
            </div>
          )}
        </div>
        <div className="p-6">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-gray-500">
            {article.category?.name && (
              <span className="text-pink-700">{article.category.name}</span>
            )}
            <span>{formatDate(article.publishedAt)}</span>
          </div>
          <h2 className="text-2xl font-light leading-tight text-[#1f2238] transition group-hover:text-pink-700">
            {article.title}
          </h2>
          {article.excerpt && (
            <p className="mt-3 line-clamp-3 text-base leading-relaxed text-gray-600">
              {article.excerpt}
            </p>
          )}
          <span className="mt-5 inline-block text-sm font-medium text-pink-700 underline underline-offset-4">
            Read more
          </span>
        </div>
      </Link>
    </article>
  );
}
