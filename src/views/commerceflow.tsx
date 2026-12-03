import Link from "next/link";
import { PipelineExplorer } from "@/components/pipeline-explorer";
import { NewTabLink } from "@/components/links";
import { localizedPath, type Locale } from "@/lib/locale";
import { commerceFlow, site } from "@/profile";

const architecture = {
  es: [
    ["Infraestructura y origen", "Aprovisioné la infraestructura con Terraform y cargué cinco tablas transaccionales en Aurora PostgreSQL Serverless v2."],
    ["Procesamiento y calidad", "Implementé ingestas y validaciones con Glue y PySpark. Generé tablas de hechos y dimensiones en Parquet sobre S3."],
    ["Operación del flujo", "Orquesté el pipeline con Step Functions y EventBridge Scheduler, y verifiqué la conexión a Aurora con Lambda."],
  ],
  en: [
    ["Infrastructure and source", "I provisioned infrastructure with Terraform and loaded five transactional tables into Aurora PostgreSQL Serverless v2."],
    ["Processing and quality", "I implemented ingestion and validation with Glue and PySpark, and wrote fact and dimension tables as Parquet on S3."],
    ["Pipeline operations", "I orchestrated the pipeline with Step Functions and EventBridge Scheduler and verified Aurora connectivity with Lambda."],
  ],
};

const englishResults = [["32,500", "rows validated in Gold"], ["≈ 13 min", "execution time"], ["≈ USD 4", "lab cost"]];

const demoCopy = {
  es: [
    ["Ingesta", "Una orden llega desde Aurora PostgreSQL. Bronze conserva sus campos de origen para poder rastrearlos durante el procesamiento."],
    ["Calidad", "PySpark limpia los estados y convierte los importes a decimal. En este ejemplo ambas órdenes son válidas, aunque tienen estados distintos."],
    ["Analítica", "Gold resume las ventas completadas a partir de las órdenes limpias. La orden cancelada queda fuera del total de ventas."],
  ],
  en: [
    ["Ingestion", "Orders arrive from Aurora PostgreSQL. Bronze preserves the source fields so they can be traced during processing."],
    ["Quality", "PySpark normalizes order statuses and converts amounts to decimals. Both example orders are valid, even though their statuses differ."],
    ["Analytics", "Gold summarizes completed sales from the clean orders. The canceled order is excluded from total sales."],
  ],
};

export function CommerceFlowPage({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <>
      <header className="case-hero">
        <Link className="text-link" href={localizedPath(locale, "/proyectos")}>{en ? "Back to projects" : "Volver a proyectos"}</Link>
        <h1>CommerceFlow</h1>
        <p>{en ? commerceFlow.descriptionEn : commerceFlow.description}</p>
        <div className="actions">
          <NewTabLink className="button button-accent" href={site.project} locale={locale}>{en ? "Open in GitHub" : "Abrir en GitHub"}</NewTabLink>
          <a className="button button-on-dark" href="#demo">{en ? "Try the demo" : "Probar el flujo"}</a>
        </div>
      </header>
      <dl className="metrics case-metrics" aria-label={en ? "Lab results" : "Resultados del laboratorio"}>
        {(en ? englishResults : commerceFlow.results).map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>

      <section id="demo" className="section case-section" aria-labelledby="demo-title">
        <h2 id="demo-title">{en ? "Explore the pipeline" : "Explora el pipeline"}</h2>
        <p className="lede mt-3 mb-6">{en ? "Choose a layer to follow two sample orders from ingestion through analytics. The demo runs in your browser." : "Selecciona una capa para seguir dos órdenes ficticias desde la ingesta hasta su uso en analítica. La demo se ejecuta en tu navegador."}</p>
        <PipelineExplorer locale={locale} copy={demoCopy[locale]} />
      </section>

      <section className="section case-section" aria-labelledby="architecture-title">
        <h2 id="architecture-title">{en ? "How I built it" : "Cómo lo construí"}</h2>
        <ol className="architecture-grid">
          {architecture[locale].map(([title, description]) => <li className="panel" key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ol>
      </section>
    </>
  );
}
