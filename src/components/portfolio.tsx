import type { ReactNode } from "react";
import Link from "next/link";
import { type Locale, localizedPath } from "@/lib/locale";
import { commerceFlow, englishExperience, experience, projectExamples, showFreelance, site } from "@/profile";
import { NewTabLink } from "./links";
import { Icon } from "./icons";

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return <header className="page-intro"><h1>{title}</h1><p className="lede">{children}</p></header>;
}

export function ExperienceList({ locale, expanded = false }: { locale: Locale; expanded?: boolean }) {
  const entries = locale === "en"
    ? experience.map((entry, index) => ({ ...entry, ...englishExperience[index] }))
    : experience;
  return (
    <ol className="experience-list">
      {entries.map(({ company, role, period, summary, details }) => (
        <li className="experience-row" key={company}>
          <div className="experience-company"><h3>{company}</h3><p className="muted experience-period">{period}</p></div>
          <div>
            <p className="font-semibold">{role}</p>
            {expanded ? (
              <ul className="detail-list">{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            ) : <p className="muted mt-1">{summary}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function TagList({ items, locale }: { items: string[]; locale: Locale }) {
  return <ul className="tag-list" aria-label={locale === "es" ? "Tecnologías" : "Technologies"}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function ProjectCard({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const stages = [[en ? "Source" : "Origen", "Aurora PostgreSQL"], [en ? "Transform" : "Transformación", "Glue + PySpark"], [en ? "Destination" : "Destino", "Amazon S3"]];
  return (
    <article className="project-card">
      <div className="project-copy">
        <h3>{commerceFlow.name}</h3>
        <p className="muted">{en ? commerceFlow.descriptionEn : commerceFlow.description}</p>
        <TagList items={commerceFlow.stack} locale={locale} />
        <div className="actions">
          <Link className="button button-primary" href={localizedPath(locale, commerceFlow.path)}>{en ? "View case study" : "Ver caso de estudio"}</Link>
          <NewTabLink className="button" href={site.project} locale={locale}>{en ? "Open in GitHub" : "Abrir en GitHub"}</NewTabLink>
        </div>
      </div>
      <div className="flow-preview">
        <p className="eyebrow">{en ? "Batch pipeline" : "Pipeline batch"}</p>
        <ol aria-label={en ? "CommerceFlow stages" : "Flujo de CommerceFlow"}>
          {stages.map(([label, service], index) => (
            <li key={service}><span aria-hidden="true">{index + 1}</span><div><small>{label}</small>{service}</div></li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function ProjectExamples({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <div className="example-grid">
      {projectExamples.map(({ name, description, detail, stack }) => (
        <article className="panel example-card" key={name.en}>
          <h3>{name[locale]}</h3>
          <p className="muted">{description[locale]}</p>
          <TagList items={stack} locale={locale} />
          <details>
            <summary>{en ? "Explore the design" : "Ver planteamiento"}<Icon name="chevron" /></summary>
            <p className="muted">{detail[locale]}</p>
          </details>
        </article>
      ))}
    </div>
  );
}

export function ContactCallout({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const text = {
    es: { jobs: "Estoy abierto a posiciones en planilla como ingeniero de datos.", freelance: "Estoy abierto a posiciones en planilla y a proyectos freelance de ingeniería de datos." },
    en: { jobs: "I’m open to full-time data engineering roles.", freelance: "I’m open to full-time roles and freelance data engineering projects." },
  };
  return (
    <article className="contact-callout">
      <h2>{en ? "Let’s work together" : "Trabajemos juntos"}</h2>
      <p>{text[locale][showFreelance ? "freelance" : "jobs"]}</p>
      <Link className="button button-accent" href={localizedPath(locale, "/contacto")}>{en ? "Contact me" : "Contactarme"}</Link>
    </article>
  );
}
