"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icons";
import { colorSchemeQuery, themeKey } from "@/lib/theme";
import { type Locale, type PagePath, languagePath, localizedPath } from "@/lib/locale";

export function ThemeToggle({ locale }: { locale: Locale }) {
  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (matchMedia(colorSchemeQuery).matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(themeKey, next); } catch { /* Keep the in-page preference if storage is unavailable. */ }
  }
  return (
    <button className="icon-button theme-toggle" type="button" onClick={toggle}>
      <span className="show-on-light"><Icon name="moon" /><span className="sr-only">{locale === "es" ? "Activar modo oscuro" : "Switch to dark mode"}</span></span>
      <span className="show-on-dark"><Icon name="sun" /><span className="sr-only">{locale === "es" ? "Activar modo claro" : "Switch to light mode"}</span></span>
    </button>
  );
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const target = locale === "es" ? "en" : "es";
  return (
    <a className="icon-button language-toggle" href={languagePath(pathname, target)} hrefLang={target}
      aria-label={locale === "es" ? "Cambiar a inglés" : "Switch to Spanish"}>
      <Icon name="globe" /><span aria-hidden="true">{target.toUpperCase()}</span>
    </a>
  );
}

export function HeaderNav({ locale, items }: { locale: Locale; items: { path: PagePath; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav className="nav-links" aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>
      {items.map(({ path, label }) => {
        const href = localizedPath(locale, path);
        const current = pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined;
        return <Link key={path} href={href} aria-current={current}>{label}</Link>;
      })}
    </nav>
  );
}
