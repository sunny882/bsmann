import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01";

export const sanityConfig = {
  projectId: projectId || "",
  dataset: dataset || "production",
  apiVersion,
};

/**
 * Read-only client used by server components. The published perspective
 * prevents drafts and other non-published revisions from reaching visitors.
 */
export const sanityClient = createClient({
  ...sanityConfig,
  useCdn: true,
  perspective: "published",
});

export function hasSanityConfig() {
  return Boolean(projectId && dataset);
}
