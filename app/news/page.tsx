import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import NewsCard from "@/components/news/NewsCard";
import { getArticles } from "@/lib/sanity/api";
import { hasImageAsset, urlForImage } from "@/lib/sanity/image";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Company News | BS Mann Trucking Inc",
  description:
    "Company news, announcements, and updates from BS Mann Trucking Inc.",
  openGraph: {
    title: "Company News | BS Mann Trucking Inc",
    description:
      "Company news, announcements, and updates from BS Mann Trucking Inc.",
    type: "website",
  },
};

export default async function NewsPage() {
  const articles = await getArticles();
  const featured = articles[0];
  const remaining = articles.slice(1);

  return (
    <main className="bg-white text-[#1f2238]">
      <section className="bg-[#5f616b] px-4 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.25em] text-gray-200">
            BS Mann Trucking Inc
          </p>
          <h1 className="mt-4 text-5xl font-light tracking-wide md:text-7xl">
            COMPANY NEWS
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-200">
            Updates, milestones, and stories from our team and the road.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        {!featured ? (
          <div className="border border-dashed border-gray-300 px-6 py-20 text-center">
            <h2 className="text-3xl font-light">News is coming soon</h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-600">
              We are preparing company updates. Please check back soon.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-pink-700">
                  Latest update
                </p>
                <h2 className="mt-2 text-3xl font-light md:text-4xl">
                  Featured news
                </h2>
              </div>
            </div>

            <Link
              href={`/news/${featured.slug}`}
              className="group grid overflow-hidden border border-gray-200 bg-gray-50 md:grid-cols-2"
            >
              <div className="relative aspect-[4/3] min-h-72 bg-gray-100 md:min-h-0">
                {hasImageAsset(featured.coverImage) ? (
                  <Image
                    src={urlForImage(featured.coverImage)
                      .width(1200)
                      .height(900)
                      .fit("crop")
                      .url()}
                    alt={
                      featured.imageAlt ||
                      featured.coverImage.alt ||
                      featured.title
                    }
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : null}
              </div>
              <div className="flex flex-col justify-center p-7 md:p-12">
                <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em] text-gray-500">
                  {featured.category?.name && (
                    <span className="text-pink-700">
                      {featured.category.name}
                    </span>
                  )}
                  <span>
                    {new Intl.DateTimeFormat("en-US", {
                      dateStyle: "medium",
                    }).format(new Date(featured.publishedAt))}
                  </span>
                </div>
                <h3 className="mt-5 text-3xl font-light leading-tight transition group-hover:text-pink-700 md:text-4xl">
                  {featured.title}
                </h3>
                {featured.excerpt && (
                  <p className="mt-5 text-lg leading-relaxed text-gray-600">
                    {featured.excerpt}
                  </p>
                )}
                <span className="mt-7 text-sm font-medium text-pink-700 underline underline-offset-4">
                  Read the full story
                </span>
              </div>
            </Link>

            {remaining.length > 0 && (
              <div className="mt-16">
                <h2 className="mb-8 text-3xl font-light md:text-4xl">
                  More news
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {remaining.map((article) => (
                    <NewsCard key={article._id} article={article} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
