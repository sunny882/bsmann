import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

import { sanityConfig } from "./client";
import type { SanityImage } from "./types";

const builder = createImageUrlBuilder(sanityConfig);

export function hasImageAsset(
  source: SanityImage | null | undefined,
): source is SanityImage & { asset: { _ref: string; _type: "reference" } } {
  return Boolean(source?.asset?._ref);
}

export function urlForImage(source: SanityImageSource) {
  return builder.image(source);
}
