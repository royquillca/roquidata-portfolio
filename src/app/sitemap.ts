import type { MetadataRoute } from "next";
import { locales, localizedPath, pagePaths } from "@/lib/locale";
import { site } from "@/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => pagePaths.map(path => ({
    url: new URL(localizedPath(locale, path), site.url).href,
    alternates: {
      languages: {
        "es-PE": new URL(localizedPath("es", path), site.url).href,
        en: new URL(localizedPath("en", path), site.url).href,
      },
    },
  })));
}
