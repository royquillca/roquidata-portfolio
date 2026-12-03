"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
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
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const optionsId = useId();

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="language-switch" ref={container} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <button className="icon-button language-toggle" type="button" ref={trigger}
        aria-label={locale === "es" ? "Elegir idioma, actual: Español" : "Choose language, current: English"}
        aria-expanded={open} aria-controls={optionsId} onClick={() => setOpen(!open)}>
        <Icon name="globe" /><span aria-hidden="true">{locale.toUpperCase()}</span>
        <Icon name="chevron" className="language-chevron" />
      </button>
      <ul className="language-options" id={optionsId} hidden={!open}
        aria-label={locale === "es" ? "Idioma" : "Language"}>
        {(["es", "en"] as const).map(option => (
          <li key={option}>
            <a href={languagePath(pathname, option)} hrefLang={option} lang={option}
              aria-current={locale === option ? "true" : undefined} onClick={() => setOpen(false)}>
              <span>{option === "es" ? "Español" : "English"}</span>
              {locale === option && <span aria-hidden="true">✓</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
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
