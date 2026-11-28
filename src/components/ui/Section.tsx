import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SectionId } from "@/types/content";
import styles from "@/components/ui/Section.module.css";

export type SectionTone = "plain" | "sage" | "forest";

interface SectionProps {
  id: SectionId;
  title: string;
  intro?: string;
  tone?: SectionTone;
  /** Línea divisoria superior, para separar dos secciones del mismo tono. */
  divided?: boolean;
  /** Elemento alineado a la derecha del título (por ejemplo, un botón). */
  action?: ReactNode;
  children: ReactNode;
}

/** Envoltorio común de cada sección: espaciado, fondo y encabezado. */
export function Section({ id, title, intro, tone = "plain", divided = false, action, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn(styles.section, styles[tone], divided && styles.divided)}>
      <div className="wrap">
        <header className={cn(styles.header, action !== undefined && styles.headerWithAction)}>
          <div>
            <h2 id={headingId} className={styles.title}>
              {title}
            </h2>
            {intro && <p className={styles.intro}>{intro}</p>}
          </div>
          {action}
        </header>
        {children}
      </div>
    </section>
  );
}
