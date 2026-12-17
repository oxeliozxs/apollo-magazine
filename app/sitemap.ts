import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 return ["/", "/en"].map(path => ({url: new URL(path, "https://apollomagazine.ch").href, changeFrequency: "monthly", priority: 1}));
}
