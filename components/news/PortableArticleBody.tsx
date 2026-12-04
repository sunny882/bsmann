import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";

import { hasImageAsset, urlForImage } from "@/lib/sanity/image";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!hasImageAsset(value)) return null;

      const imageUrl = urlForImage(value).width(1400).fit("max").url();

      return (
        <figure className="my-10">
          <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
            <Image
              src={imageUrl}
              alt={value.alt || "Article photograph"}
              fill
              sizes="(min-width: 1024px) 900px, 100vw"
              className="object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="mt-2 text-sm text-gray-500">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    normal: ({ children }) => <p className="my-5">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-10 mb-4 text-3xl font-light text-[#1f2238]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-3 text-2xl font-light text-[#1f2238]">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-4 border-pink-700 pl-5 italic text-gray-600">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noreferrer" : undefined}
        className="text-pink-700 underline underline-offset-4"
      >
        {children}
      </a>
    ),
  },
};

export default function PortableArticleBody({ value }: { value: unknown[] }) {
  return (
    <div className="text-lg leading-relaxed text-gray-700">
      <PortableText value={value as never} components={components} />
    </div>
  );
}
