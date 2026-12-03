import type { ReactNode } from "react";
import Link from "next/link";
import { HeaderNav, LanguageSwitch, ThemeToggle } from "@/components/header-controls";
import { CvLink } from "@/components/links";
import { contactEmailLink } from "@/lib/contact-email";
import { type Locale, type PagePath, localizedPath, pages } from "@/lib/locale";
import { applySavedTheme } from "@/lib/theme";
import { site } from "@/profile";
import "@fontsource-variable/geist";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "@/app/globals.css";

const menu = ["/experiencia", "/proyectos", "/articulos", "/contacto"] satisfies PagePath[];

export function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  const en = locale === "en";
  return (
    <html lang={en ? "en" : "es-PE"} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: applySavedTheme }} /></head>
      <body>
        <a href="#contenido" className="skip-link">{en ? "Skip to content" : "Saltar al contenido"}</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="wordmark" href={localizedPath(locale, "/")}><span className="brand-mark" aria-hidden="true">R</span>roquidata</Link>
            <HeaderNav locale={locale} items={menu.map(path => ({ path, label: pages[path][locale] }))} />
            <div className="header-actions">
              <ThemeToggle locale={locale} />
              <LanguageSwitch locale={locale} />
              <CvLink locale={locale} className="button nav-cv">CV</CvLink>
            </div>
          </div>
        </header>
        <main id="contenido" tabIndex={-1} className="shell grow">{children}</main>
        <footer className="site-footer">
          <div className="shell flex flex-wrap items-center justify-between gap-4">
            <span>{site.name}</span>
            <div className="footer-links"><span>{en ? "Lima, Peru" : "Lima, Perú"}</span><a href={contactEmailLink(site.email, locale)}>{en ? "Email" : "Correo"}</a></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
