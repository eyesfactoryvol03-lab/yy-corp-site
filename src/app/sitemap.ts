import type { MetadataRoute } from "next";

const BASE_URL = "https://yy-corp.jp";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: "/", changeFrequency: "weekly" as const, priority: 1.0 },
    { url: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { url: "/services", changeFrequency: "monthly" as const, priority: 0.9 },
    { url: "/works", changeFrequency: "weekly" as const, priority: 0.8 },
    { url: "/blog", changeFrequency: "weekly" as const, priority: 0.7 },
    { url: "/contact", changeFrequency: "monthly" as const, priority: 0.9 },
    { url: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
