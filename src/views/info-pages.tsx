import Link from "next/link";
import { Icon } from "@/components/icons";
import { PageIntro } from "@/components/portfolio";
import { ProjectShowcase } from "@/components/project-showcase";
import { contactEmailLink } from "@/lib/contact-email";
import { ContactForm } from "@/components/contact-form";
import { localizedPath, type Locale } from "@/lib/locale";
import { showFreelance, site } from "@/profile";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <div className="projects-page">
      <PageIntro title={en ? "Projects" : "Proyectos"}>{en ? "Data pipelines and tools for AWS." : "Pipelines de datos y herramientas para AWS."}</PageIntro>
      <section className="section section-after-intro" aria-labelledby="projects-live">
        <h2 id="projects-live" className="sr-only">{en ? "Featured projects" : "Proyectos destacados"}</h2>
        <ProjectShowcase locale={locale} />
      </section>
    </div>
  );
}

export function ArticlesPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <>
      <PageIntro title={en ? "Articles" : "Artículos"}>{en ? "Notes on data engineering and artificial intelligence." : "Apuntes sobre ingeniería de datos e inteligencia artificial."}</PageIntro>
      <section className="section" aria-labelledby="article-title">
        <article className="article-card article-card-wide">
          <p className="eyebrow">{en ? "Upcoming article" : "Próxima publicación"}</p>
          <h2 id="article-title">{en ? "Context Engineering for AI" : "Context Engineering para IA"}</h2>
        </article>
      </section>
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <div className="contact-page">
      <PageIntro title={en ? "Contact" : "Contacto"}>{en ? "Let’s talk about your data engineering needs." : "Conversemos sobre tus necesidades de ingeniería de datos."}</PageIntro>
      <section className="section section-after-intro" aria-label={en ? "Contact form" : "Formulario de contacto"}>
        <ContactForm locale={locale} allowFreelance={showFreelance} />
        <p className="mt-6">{en ? "Direct email" : "Correo directo"} <a className="text-link ml-2" href={contactEmailLink(site.email, locale)}>{site.email}</a></p>
      </section>
    </div>
  );
}

export function CvPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <>
      <PageIntro title={en ? "Résumé" : "Currículum"}>{en ? "Download my résumé for my experience, AWS projects, training, and technical skills." : "Descarga mi CV para consultar mi experiencia, proyectos en AWS, formación y competencias técnicas."}</PageIntro>
      <section className="section" aria-labelledby="cv-name">
        <div className="panel">
          <h2 id="cv-name">{site.name}</h2>
          <p className="muted mt-2">{en ? "Data Engineer" : "Ingeniero de datos"}</p>
          <p className="mono muted mt-2">{en ? "PDF · 2 pages · Spanish" : "PDF · 2 páginas · Español"}</p>
          <div className="actions mt-6">
            <a className="button button-primary" href={site.cv} download="CV-roy-quillca-de.pdf"><Icon name="download" />{en ? "Download résumé (PDF)" : "Descargar CV (PDF)"}</a>
            <Link className="button" href={localizedPath(locale, "/experiencia")}>{en ? "View experience" : "Ver experiencia"}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
