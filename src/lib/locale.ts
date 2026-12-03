export type Locale = "es" | "en";

export const locales = ["es", "en"] as const;

export const pages = {
  "/": { englishPath: "/en", es: "Ingeniero de datos", en: "Data Engineer" },
  "/experiencia": { englishPath: "/en/experience", es: "Experiencia", en: "Experience" },
  "/proyectos": { englishPath: "/en/projects", es: "Proyectos", en: "Projects" },
  "/proyectos/commerceflow": { englishPath: "/en/projects/commerceflow", es: "CommerceFlow", en: "CommerceFlow" },
  "/articulos": { englishPath: "/en/articles", es: "Artículos", en: "Articles" },
  "/contacto": { englishPath: "/en/contact", es: "Contacto", en: "Contact" },
  "/cv": { englishPath: "/en/resume", es: "Currículum", en: "Résumé" },
} as const;

export type PagePath = keyof typeof pages;
export const pagePaths = Object.keys(pages) as PagePath[];

export function localizedPath(locale: Locale, path: PagePath) {
  return locale === "en" ? pages[path].englishPath : path;
}

export function languagePath(pathname: string, locale: Locale) {
  const path = pagePaths.find(key => key === pathname || pages[key].englishPath === pathname);
  return localizedPath(locale, path ?? "/");
}
