import type { MetadataRoute } from "next";
import { siteUrl, studies, updated } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: updated, images: ["viewpoint", "cafe", "waterfall"].map((f) => `${siteUrl}/interests/${f}.webp`) },
    ...studies.map((s) => ({ url: siteUrl + s.path, lastModified: updated })),
    { url: `${siteUrl}/resume`, lastModified: updated },
  ];
}
