import type { MetadataRoute } from "next";
import { nav, projects, site } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...nav.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}`)];
  return pages.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, lastModified: new Date() }));
}
