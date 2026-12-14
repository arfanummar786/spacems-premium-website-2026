import type { MetadataRoute } from "next";
import { categories } from "@/data/products";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/about-us", "/products", "/projects", "/manufacturing-capacity", "/contact-us"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...categories.map((c) => ({ url: `${site.url}${c.href}`, lastModified: now, changeFrequency: "monthly" as const, priority: c.slug === "hat" ? 0.9 : 0.7 })),
  ];
}
