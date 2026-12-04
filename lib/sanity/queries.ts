// GROQ is plain text; keeping this tiny helper avoids adding a second query
// package when the official Sanity client already handles the requests.
const groq = String.raw;

export const articleCardFields = groq`{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  imageAlt,
  "category": category->{name, "slug": slug.current},
  publishedAt
}`;

export const allArticlesQuery = groq`*[
  _type == "article" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()
] | order(publishedAt desc) ${articleCardFields}`;

export const articleBySlugQuery = groq`*[
  _type == "article" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()
][0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  imageAlt,
  "category": category->{name, "slug": slug.current},
  publishedAt,
  body,
  seoTitle,
  seoDescription
}`;

export const articleSlugsQuery = groq`*[
  _type == "article" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()
].slug.current`;
