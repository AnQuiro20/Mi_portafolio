"use client";

import { useState } from "react";
import { contributionChartUrl } from "@/lib/github";
import styles from "@/components/sections/GitHub/GitHub.module.css";

/** Gráfico de contribuciones (servicio externo). Si no carga, se oculta. */
export function ContributionChart({ alt }: { alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    <div className={styles.chart}>
      {/* Imagen SVG externa y dinámica: no pasa por next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={contributionChartUrl()} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}
