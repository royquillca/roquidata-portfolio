import type { ReactNode } from "react";
import type { Locale } from "@/lib/locale";
import { site } from "@/profile";
import { Icon } from "./icons";

export function NewTabLink({ href, locale, children, className }: {
  href: string; locale: Locale; children: ReactNode; className?: string;
}) {
  const notice = locale === "es" ? "Abre en una nueva pestaña" : "Opens in a new tab";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" title={notice} className={className}>
      {children}<Icon className="link-icon" name="external" /><span className="sr-only"> ({notice})</span>
    </a>
  );
}

export function CvLink({ locale, children, className }: { locale: Locale; children: ReactNode; className?: string }) {
  return <NewTabLink href={site.cv[locale]} locale={locale} className={className}>{children}</NewTabLink>;
}
