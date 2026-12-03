"use client";

import { useState } from "react";
import type { Locale } from "@/lib/locale";

const stages = [
  {
    id: "bronze",
    name: "Bronze",
    columns: ["order_id", "status", "total"],
    rows: [["1001", " completed ", "89.90"], ["1002", " cancelled ", "42.50"]],
  },
  {
    id: "silver",
    name: "Silver",
    columns: ["order_id", "status_clean", "total_decimal"],
    rows: [["1001", "completed", "89.90"], ["1002", "cancelled", "42.50"]],
  },
  {
    id: "gold",
    name: "Gold",
    columns: ["metric", "orders", "total"],
    rows: [["completed_sales", "1", "89.90"]],
  },
];

export function PipelineExplorer({ locale, copy }: { locale: Locale; copy: string[][] }) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];

  return (
    <div className="pipeline-explorer">
      <div className="pipeline-controls" role="group" aria-label={en ? "Pipeline layers" : "Capas del pipeline"}>
        {stages.map(({ id, name }, index) => (
          <button className={`pipeline-step ${id}`} key={id} type="button" aria-pressed={selected === index}
            aria-controls="pipeline-output" onClick={() => setSelected(index)}>
            <span>{copy[index][0]}</span><strong>{name}</strong>
          </button>
        ))}
      </div>
      <div id="pipeline-output" className="pipeline-output" aria-live="polite">
        <h3>{stage.name}</h3>
        <p>{copy[selected][1]}</p>
        <div className="table-wrap" role="region" aria-label={en ? `Example table in ${stage.name}` : `Tabla de ejemplo en ${stage.name}`} tabIndex={0}>
          <table>
            <caption className="sr-only">{en ? "Sample data in" : "Datos ilustrativos en"} {stage.name}</caption>
            <thead><tr>{stage.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody>{stage.rows.map(row => <tr key={row[0]}>{row.map((cell, index) => <td key={stage.columns[index]}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
