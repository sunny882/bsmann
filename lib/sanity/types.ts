export type SanityImage = {
  _type: "image";
  asset?: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
};

export type ArticleCard = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: SanityImage;
  imageAlt?: string;
  category?: {
    name: string;
    slug: string;
  };
  publishedAt: string;
};

export type Article = ArticleCard & {
  body?: unknown[];
  seoTitle?: string;
  seoDescription?: string;
};
