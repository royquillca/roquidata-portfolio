import type { Metadata } from "next";
import { commerceFlow, site } from "@/profile";
import { type Locale, type PagePath, localizedPath, pages } from "./locale";

export function pageMetadata(locale: Locale, path: PagePath): Metadata {
  const description = path === "/proyectos/commerceflow"
    ? (locale === "en" ? commerceFlow.descriptionEn : commerceFlow.description)
    : (locale === "en"
      ? "Roy Quillca, data engineer in Lima, Peru. Batch pipelines, PySpark, and AWS migrations."
      : "Roy Quillca, ingeniero de datos en Lima, Perú. Pipelines batch, PySpark y migraciones a AWS.");
  return {
    description,
    metadataBase: new URL(site.url),
    title: path === "/" ? { absolute: `${site.name} · ${pages[path][locale]}` } : pages[path][locale],
    alternates: {
      canonical: localizedPath(locale, path),
      languages: {
        "es-PE": localizedPath("es", path),
        en: localizedPath("en", path),
        "x-default": localizedPath("es", path),
      },
    },
    openGraph: { type: "website", locale: locale === "es" ? "es_PE" : "en_US", siteName: site.domain },
  };
}
