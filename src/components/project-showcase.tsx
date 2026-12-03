"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { type Locale, localizedPath } from "@/lib/locale";
import { commerceFlow, site } from "@/profile";
import { Icon } from "./icons";
import { NewTabLink } from "./links";

const projects = [
  {
    name: "CommerceFlow",
    status: { es: "Laboratorio ejecutado en AWS", en: "Lab executed on AWS" },
    description: { es: commerceFlow.description, en: commerceFlow.descriptionEn },
    stack: commerceFlow.stack,
    images: [
      { file: "glue", es: "Jobs de transformación en AWS Glue", en: "Transformation jobs in AWS Glue" },
      { file: "gold", es: "Tablas analíticas de la capa Gold en S3", en: "Gold analytics tables in S3" },
      { file: "execution", es: "Ejecución completa en Step Functions", en: "End-to-end Step Functions execution" },
    ],
    details: {
      es: ["Aurora PostgreSQL como origen, transformaciones con Glue y PySpark, y capas Bronze, Silver y Gold en S3.", "Orquestación con Step Functions, programación con EventBridge e infraestructura con Terraform.", "32 500 filas validadas en Gold y ejecución integral de aproximadamente 13 minutos en el laboratorio."],
      en: ["Aurora PostgreSQL source, Glue and PySpark transformations, and Bronze, Silver, and Gold layers in S3.", "Step Functions orchestration, EventBridge scheduling, and Terraform infrastructure.", "32,500 validated Gold rows and an end-to-end lab execution of approximately 13 minutes."],
    },
    folder: "commerceflow",
  },
  {
    name: "Dagvane",
    status: { es: "En desarrollo · validación local", en: "In development · locally validated" },
    description: {
      es: "Plataforma self-hosted para definir, validar y gestionar pipelines de datos orientados a servicios nativos de AWS.",
      en: "A self-hosted platform to define, validate, and manage data pipelines targeting AWS-native services.",
    },
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "Docker"],
    images: [
      { file: "pipelines", es: "Registro de pipelines de Dagvane", en: "Dagvane pipeline registry" },
      { file: "graph", es: "Detalle del pipeline y grafo de dependencias", en: "Pipeline details and dependency graph" },
      { file: "editor", es: "Editor de definiciones YAML y JSON", en: "YAML and JSON definition editor" },
    ],
    details: {
      es: ["Definiciones YAML/JSON, validación de pipelines, grafo de dependencias e historial inmutable de revisiones.", "Frontend en Next.js y TypeScript; API en FastAPI y Python, con autenticación, roles y permisos por conexión.", "Compilación nativa y exportación verificadas localmente. La validación y ejecución real en AWS siguen pendientes.", "Capturas de una revisión visual local con datos de prueba."],
      en: ["YAML/JSON definitions, pipeline validation, dependency graphs, and immutable revision history.", "Next.js and TypeScript frontend; FastAPI and Python API with authentication, roles, and per-connection permissions.", "Native compilation and exports verified locally. Live AWS validation and execution remain pending.", "Screenshots from a local visual review using test data."],
    },
    folder: "dagvane",
  },
];

function ImageViewer({ project, selected, setSelected, locale, onClose }: {
  project: typeof projects[number]; selected: number; setSelected: (value: number) => void; locale: Locale; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const current = project.images[selected];
  const en = locale === "en";
  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      // React Strict Mode replays effects on mount. Closing here would emit
      // a close event and dismiss the viewer immediately after opening it.
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return <dialog ref={dialog} className="project-image-viewer" aria-labelledby={titleId} onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
    onKeyDown={event => {
      if (event.key === "ArrowRight") { event.preventDefault(); setSelected((selected + 1) % 3); }
      if (event.key === "ArrowLeft") { event.preventDefault(); setSelected((selected + 2) % 3); }
    }}>
    <div className="project-viewer-content">
      <header><h2 id={titleId}>{project.name}</h2>
        <button type="button" className="button" autoFocus onClick={() => dialog.current?.close()}>{en ? "Minimize" : "Minimizar"}<Icon name="minimize" /></button>
      </header>
      <div className="project-viewer-image"><Image src={`/images/projects/${project.folder}/${current.file}.png`} alt={current[locale]} fill sizes="(min-width: 960px) 70vw, 95vw" /></div>
      <div className="showcase-gallery-bar">
        <p aria-live="polite" aria-atomic="true">{selected + 1} / 3 · {current[locale]}</p>
        <div className="showcase-gallery-buttons">
          <button type="button" onClick={() => setSelected((selected + 2) % 3)}>{en ? "Previous" : "Anterior"}</button>
          <button type="button" onClick={() => setSelected((selected + 1) % 3)}>{en ? "Next" : "Siguiente"}</button>
        </div>
      </div>
    </div>
  </dialog>;
}

function ShowcaseCard({ project, locale }: { project: typeof projects[number]; locale: Locale }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const id = useId();
  const en = locale === "en";
  const current = project.images[selected];
  const imagePath = (file: string) => `/images/projects/${project.folder}/${file}.png`;
  return (
    <article className="showcase-card">
      <div className="showcase-gallery" role="region" aria-label={`${en ? "Gallery" : "Galería"}: ${project.name}`} aria-roledescription={en ? "carousel" : "carrusel"}>
        <button className="showcase-image" type="button" onClick={() => setZoomed(true)} aria-haspopup="dialog"
          aria-label={`${current[locale]}. ${en ? "Enlarge image" : "Ampliar imagen"}`}>
          <Image key={selected} src={imagePath(current.file)} alt={current[locale]} fill sizes="(min-width: 960px) 560px, 90vw" />
          <span className="showcase-image-open"><Icon name="maximize" /></span>
        </button>
        <div className="showcase-gallery-bar">
          <p aria-live="polite" aria-atomic="true">{selected + 1} / 3 · {current[locale]}</p>
          <div className="showcase-gallery-buttons">
            <button type="button" onClick={() => setSelected((selected + 2) % 3)} aria-label={`${en ? "Previous image" : "Imagen anterior"}: ${project.name}`}>{en ? "Prev." : "Ant."}</button>
            <button type="button" onClick={() => setSelected((selected + 1) % 3)} aria-label={`${en ? "Next image" : "Imagen siguiente"}: ${project.name}`}>{en ? "Next" : "Sig."}</button>
          </div>
        </div>
        <div className="showcase-thumbnails" role="group" aria-label={en ? "Choose image" : "Elegir imagen"}>
          {project.images.map((item, index) => <button type="button" key={item.file} aria-pressed={selected === index}
            aria-label={`${index + 1}: ${item[locale]}`} onClick={() => setSelected(index)}>
            <Image src={imagePath(item.file)} alt="" fill sizes="160px" />
          </button>)}
        </div>
      </div>
      <div className="showcase-content">
        <p className="showcase-status">{project.status[locale]}</p>
        <h3>{project.name}</h3>
        <p className="showcase-description">{project.description[locale]}</p>
        <ul className="tag-list" aria-label={en ? "Technologies" : "Tecnologías"}>{project.stack.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <button type="button" className="showcase-details-toggle" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)}>
          {expanded ? (en ? "Hide details" : "Ocultar detalles") : (en ? "Explore project" : "Explorar proyecto")}<Icon name="chevron" />
        </button>
        <div id={id} className="showcase-details" data-open={expanded} inert={!expanded}>
          <div><ul className="detail-list">{project.details[locale].map(detail => <li key={detail}>{detail}</li>)}</ul>
            {project.folder === "commerceflow" && <div className="actions mt-5">
              <Link className="button button-primary" href={localizedPath(locale, commerceFlow.path)}>{en ? "View case study" : "Ver caso de estudio"}</Link>
              <NewTabLink className="button" href={site.project} locale={locale}>GitHub</NewTabLink>
            </div>}
          </div>
        </div>
      </div>
      {zoomed && <ImageViewer project={project} selected={selected} setSelected={setSelected} locale={locale} onClose={() => setZoomed(false)} />}
    </article>
  );
}

export function ProjectShowcase({ locale }: { locale: Locale }) {
  return <div className="project-showcase">{[...projects].reverse().map(project => <ShowcaseCard key={project.name} project={project} locale={locale} />)}</div>;
}
