import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.yslabs.xyz/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["services", "work", "insights", "contact"].map((slug) => ({
      url: `https://www.yslabs.xyz/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
