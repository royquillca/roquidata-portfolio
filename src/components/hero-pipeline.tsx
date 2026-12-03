"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/locale";

let played = false;
const animationKey = "roquidata:elt-intro";

function PipelineIllustration({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 200 150" fill="none" aria-hidden="true">
      <ellipse cx="100" cy="132" rx="65" ry="10" fill="currentColor" opacity=".1" />
      {stage === 0 ? <>
        <path d="M48 44v59c0 15 104 15 104 0V44" fill="#252044" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="100" cy="44" rx="52" ry="18" fill="#3b3064" stroke="currentColor" strokeWidth="2" />
        <path d="M48 65c0 24 104 24 104 0M48 85c0 24 104 24 104 0" stroke="currentColor" strokeWidth="2" />
        <circle cx="66" cy="91" r="3" fill="currentColor" />
        <path d="m116 18 12-7 12 7-12 7-12-7Zm-51 1 8-5 8 5-8 5-8-5Z" fill="currentColor" opacity=".65" />
      </> : stage === 1 ? <>
        <path d="m35 65 65-35 65 35v48l-65 25-65-25V65Z" fill="#252044" stroke="currentColor" strokeWidth="2" />
        <path d="m35 65 65 30 65-30M100 95v43" stroke="currentColor" strokeWidth="2" />
        <path d="m50 76 50 22 50-22v20l-50 23-50-23V76Z" fill="currentColor" opacity=".15" />
        <path d="M100 10v57m-13-13 13 13 13-13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m58 43 42 20 42-20" stroke="currentColor" strokeWidth="2" opacity=".4" />
      </> : <>
        <path d="m38 43 90-20 38 22v69l-90 21-38-23V43Z" fill="#252044" stroke="currentColor" strokeWidth="2" />
        <path d="m38 43 38 23 90-21M76 66v69" stroke="currentColor" strokeWidth="2" />
        <path d="m91 113 0-20 13-3v20m9-6V77l13-3v27m9-3V63l13-3v35" fill="currentColor" opacity=".8" />
        <path d="m48 68 17 10m-17 6 17 10m-17 6 17 10" stroke="currentColor" strokeWidth="2" opacity=".5" />
        <path d="m153 15 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1 4-8Z" fill="currentColor" />
      </>}
    </svg>
  );
}

export function HeroPipeline({ locale }: { locale: Locale }) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (played) return;
    try {
      if (sessionStorage.getItem(animationKey)) return;
      sessionStorage.setItem(animationKey, "1");
    } catch { /* The in-memory flag still prevents repeats during navigation. */ }
    played = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    scene.current?.querySelectorAll(".elt-stage").forEach((element, index) => {
      element.animate([
        { opacity: 0, translate: "0 32px" },
        { opacity: 1, translate: "0 -8px", offset: .7 },
        { opacity: 1, translate: "0 0" },
      ], { duration: 1400, delay: index * 180, easing: "ease-out", fill: "backwards" });
    });
  }, []);

  const steps = locale === "es"
    ? [["Extraer", "Fuentes de datos"], ["Cargar", "Data lake"], ["Transformar", "Datos listos para analizar"]]
    : [["Extract", "Data sources"], ["Load", "Data lake"], ["Transform", "Analytics-ready data"]];

  return (
    <div className="elt-scene" ref={scene} role="img"
      aria-label={locale === "es" ? "Pipeline ELT: extraer datos, cargar en un data lake y transformar para su análisis." : "ELT pipeline: extract data, load into a data lake, and transform for analytics."}>
      <div className="elt-caption" aria-hidden="true">DATA IN MOTION <span>ELT</span></div>
      <svg className="elt-connections" viewBox="0 0 500 360" fill="none" aria-hidden="true">
        <path d="M95 105C250 105 150 185 250 185S305 280 415 280" stroke="#a88ae3" strokeWidth="2" strokeDasharray="5 7" />
        <circle cx="180" cy="139" r="5" fill="#c9acff" /><circle cx="324" cy="234" r="5" fill="#d8f997" />
      </svg>
      {steps.map(([title, subtitle], index) => (
        <div className={`elt-stage elt-stage-${index}`} key={index} aria-hidden="true">
          <PipelineIllustration stage={index} />
          <strong>{title}</strong>
          <p>{subtitle}</p>
        </div>
      ))}
    </div>
  );
}
