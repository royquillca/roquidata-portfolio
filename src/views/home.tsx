import Link from "next/link";
import { ContactCallout, ExperienceList, ProjectCard } from "@/components/portfolio";
import { CvLink } from "@/components/links";
import { type Locale, localizedPath } from "@/lib/locale";
import { commerceFlow } from "@/profile";
import { HeroPipeline } from "@/components/hero-pipeline";

export function Home({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const metrics = [
    ["200", en ? "Jobs migrated to AWS" : "Jobs migrados a AWS", "AWS"],
    ["30 M", en ? "Users in datasets I processed with PySpark" : "Usuarios cuyos datos procesé con PySpark", "PySpark"],
    ["10", en ? "ETL pipelines at BBVA Peru" : "Pipelines ETL en BBVA Perú", "ETL"],
  ];
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">{en ? "Data Engineer · Lima, Peru" : "Ingeniero de datos · Lima, Perú"}</p>
          <h1 id="home-title">Roy Quillca<span> . </span></h1>
          <p>{en ? "I build data pipelines for banking and retail. I work with Python, PySpark, and SQL, and migrate workloads to AWS." : "Construyo pipelines de datos para banca y retail. Trabajo con Python, PySpark y SQL, y migro cargas de trabajo a AWS."}</p>
          <div className="actions">
            <Link className="button button-accent" href={localizedPath(locale, commerceFlow.path)}>{en ? "Explore CommerceFlow" : "Explorar CommerceFlow"}</Link>
            <CvLink className="button button-on-dark" locale={locale}>{en ? "View resume" : "Ver CV"}</CvLink>
          </div>
        </div>
        <HeroPipeline locale={locale} />
      </section>

      <dl className="metrics" aria-label={en ? "Professional outcomes" : "Resultados profesionales"}>
        {metrics.map(([value, label, technology]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><span className="metric-value">{value}<span>+</span></span><span className="metric-tag">{technology}</span></dd>
          </div>
        ))}
      </dl>

      <section className="section" aria-labelledby="project-title">
        <div className="section-heading">
          <h2 id="project-title">{en ? "Featured project" : "Proyecto destacado"}</h2>
          <Link className="text-link" href={localizedPath(locale, "/proyectos")}>{en ? "View projects" : "Ver proyectos"}</Link>
        </div>
        <ProjectCard locale={locale} />
      </section>

      <section className="section" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">{en ? "Experience" : "Experiencia"}</h2>
          <Link className="text-link" href={localizedPath(locale, "/experiencia")}>{en ? "View full experience" : "Ver trayectoria completa"}</Link>
        </div>
        <ExperienceList locale={locale} />
      </section>

      <section className="section" aria-label={en ? "Articles and contact" : "Artículos y contacto"}>
        <div className="home-bottom">
          <article className="article-card">
            <p className="eyebrow">{en ? "Upcoming article" : "Próximo artículo"}</p>
            <h2>{en ? "Context Engineering for AI" : "Context Engineering para IA"}</h2>
            <Link className="text-link" href={localizedPath(locale, "/articulos")}>{en ? "Browse articles" : "Ir a artículos"}</Link>
          </article>
          <ContactCallout locale={locale} />
        </div>
      </section>
    </>
  );
}
