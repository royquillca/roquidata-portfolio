import { PageIntro } from "@/components/portfolio";
import { ProjectShowcase } from "@/components/project-showcase";
import { ContactForm } from "@/components/contact-form";
import type { Locale } from "@/lib/locale";
import { showFreelance } from "@/profile";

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
      </section>
    </div>
  );
}
