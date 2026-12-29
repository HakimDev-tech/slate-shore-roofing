import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/projects", "/process", "/about", "/contact"];
  return routes.map((route) => ({
    url: buildCanonicalUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/projects" || route === "/services" ? 0.8 : 0.6,
  }));
}
