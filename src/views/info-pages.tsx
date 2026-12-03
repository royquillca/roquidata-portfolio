import Link from "next/link";
import { Icon } from "@/components/icons";
import { PageIntro, ProjectCard, ProjectExamples } from "@/components/portfolio";
import { contactEmailLink, type ContactTopic } from "@/lib/contact-email";
import { localizedPath, type Locale } from "@/lib/locale";
import { showFreelance, site } from "@/profile";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <>
      <PageIntro title={en ? "Projects" : "Proyectos"}>{en ? "Data engineering projects and architecture examples on AWS." : "Proyectos y ejemplos de arquitectura de datos en AWS."}</PageIntro>
      <section className="section section-after-intro" aria-labelledby="projects-live">
        <h2 id="projects-live" className="mb-5">{en ? "Published project" : "Proyecto publicado"}</h2>
        <ProjectCard locale={locale} />
      </section>
      <section className="section" aria-labelledby="projects-examples">
        <h2 id="projects-examples" className="mb-5">{en ? "Design examples" : "Ejemplos de diseño"}</h2>
        <ProjectExamples locale={locale} />
      </section>
    </>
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

const opportunities = {
  employment: {
    es: { title: "Posición en planilla", description: "Cuéntame sobre el rol de ingeniería de datos, tu equipo y la modalidad de trabajo.", action: "Escribir sobre una vacante" },
    en: { title: "Full-time role", description: "Tell me about the data engineering role, your team, and the work arrangement.", action: "Email me about a role" },
  },
  freelance: {
    es: { title: "Proyecto freelance", description: "Cuéntame qué pipeline quieres automatizar, migrar a AWS o mejorar.", action: "Escribir sobre un proyecto" },
    en: { title: "Freelance project", description: "Tell me about the pipeline you want to automate, migrate to AWS, or improve.", action: "Email me about a project" },
  },
};

export function ContactPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const topics: ContactTopic[] = showFreelance ? ["employment", "freelance"] : ["employment"];
  return (
    <>
      <PageIntro title={en ? "Contact" : "Contacto"}>{en ? "Let’s talk about your data engineering needs." : "Conversemos sobre tus necesidades de ingeniería de datos."}</PageIntro>
      <section className="section" aria-label={en ? "Contact options" : "Opciones de contacto"}>
        <div className="contact-grid">
          {topics.map(topic => {
            const { title, description, action } = opportunities[topic][locale];
            return (
              <article className="panel" key={topic}>
                <h2>{title}</h2><p className="muted mt-3 mb-6">{description}</p>
                <a className="button button-primary self-start" href={contactEmailLink(site.email, locale, topic)}>{action}</a>
              </article>
            );
          })}
        </div>
        <p className="mt-6">{en ? "Direct email" : "Correo directo"} <a className="text-link ml-2" href={contactEmailLink(site.email, locale)}>{site.email}</a></p>
      </section>
    </>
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
