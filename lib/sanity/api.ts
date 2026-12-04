import { sanityClient, hasSanityConfig } from "./client";
import {
  allArticlesQuery,
  articleBySlugQuery,
  articleSlugsQuery,
} from "./queries";
import type { Article, ArticleCard } from "./types";

const queryOptions = { next: { revalidate: 60 } };

export async function getArticles(): Promise<ArticleCard[]> {
  if (!hasSanityConfig()) return [];

  return sanityClient.fetch<ArticleCard[]>(allArticlesQuery, {}, queryOptions);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!hasSanityConfig()) return null;

  return sanityClient.fetch<Article | null>(
    articleBySlugQuery,
    { slug },
    queryOptions,
  );
}

export async function getArticleSlugs(): Promise<string[]> {
  if (!hasSanityConfig()) return [];

  return sanityClient.fetch<string[]>(articleSlugsQuery, {}, queryOptions);
}
