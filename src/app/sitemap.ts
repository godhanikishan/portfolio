import type { MetadataRoute } from "next";
import { caseStudies, siteUrl } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...caseStudies.map((study) => ({ url: `${siteUrl}/work/${study.slug}`, priority: 0.7 })),
  ];
}
