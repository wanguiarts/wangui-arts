import type { MetadataRoute } from "next";
import { methods } from "@/data/site";

const base = "https://www.wanguiarts.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about`, changeFrequency: "yearly", priority: 0.8 },
    ...methods.map((m) => ({
      url: `${base}/work/${m.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
