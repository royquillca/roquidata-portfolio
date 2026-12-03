import { ExperienceList, PageIntro } from "@/components/portfolio";
import { CvLink } from "@/components/links";
import type { Locale } from "@/lib/locale";
import { englishSkills, skills } from "@/profile";

export function ExperiencePage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <>
      <PageIntro title={en ? "Professional experience" : "Experiencia profesional"}>{en ? "More than three years building and optimizing data pipelines in banking and retail." : "Más de tres años construyendo y optimizando pipelines de datos en banca y retail."}</PageIntro>
      <section className="section" aria-labelledby="roles-title">
        <h2 id="roles-title" className="mb-6">{en ? "Career history" : "Trayectoria"}</h2>
        <ExperienceList expanded locale={locale} />
      </section>
      <section className="section" aria-labelledby="skills-title">
        <h2 id="skills-title" className="mb-6">{en ? "Technical skills" : "Competencias técnicas"}</h2>
        <dl className="info-grid">
          {(en ? englishSkills : skills).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <CvLink className="button mt-8" locale={locale}>{en ? "View résumé" : "Ver currículum"}</CvLink>
      </section>
    </>
  );
}
