import { FaArrowUpRightFromSquare, FaGithub, FaLock } from "react-icons/fa6";
import { BulletList } from "@/components/ui/BulletList";
import { Button } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import type { CaseStudyCopy } from "@/i18n/types";
import { cn } from "@/lib/cn";
import type { CaseStudyData } from "@/types/content";
import styles from "@/components/sections/Projects/Projects.module.css";

interface CaseStudyCardProps {
  project: CaseStudyData;
  copy: CaseStudyCopy;
  openDemoLabel: string;
  viewCodeLabel: string;
}

/** Caso de estudio: panel de color con cifras y ficha técnica a la derecha. */
export function CaseStudyCard({ project, copy, openDemoLabel, viewCodeLabel }: CaseStudyCardProps) {
  const isDark = project.theme === "forest";

  return (
    <article id={project.id} className={styles.case}>
      <div className={cn(styles.aside, styles[project.theme])}>
        <h3 className={cn(styles.caseName, !isDark && styles.caseNameSmall)}>{copy.name}</h3>
        <p className={styles.tagline}>{copy.tagline}</p>

        <ul className={styles.metrics}>
          {project.metricValues.map((value, index) => (
            <li key={copy.metricLabels[index] ?? value}>
              <strong>{value}</strong> {copy.metricLabels[index]}
            </li>
          ))}
        </ul>

        {project.demo && (
          <a className={styles.demoUrl} href={project.demo.href} target="_blank" rel="noopener noreferrer">
            {project.demo.label} <FaArrowUpRightFromSquare aria-hidden />
          </a>
        )}
      </div>

      <div className={styles.body}>
        <dl className={styles.facts}>
          {copy.facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>
                {Array.isArray(fact.description) ? (
                  <BulletList items={fact.description} />
                ) : (
                  <RichText text={fact.description} />
                )}
              </dd>
            </div>
          ))}
          <div>
            <dt>{copy.technologiesLabel}</dt>
            <dd className={styles.stack}>{project.technologies.join(", ")}</dd>
          </div>
        </dl>

        {(project.demo || project.repository) && (
          <div className={styles.links}>
            {project.demo && (
              <Button href={project.demo.href} external>
                {openDemoLabel}
              </Button>
            )}
            {project.repository && (
              <Button href={project.repository} external variant="quiet" icon={<FaGithub aria-hidden />}>
                {viewCodeLabel}
              </Button>
            )}
          </div>
        )}

        {copy.note && (
          <p className={styles.note}>
            <FaLock aria-hidden /> {copy.note}
          </p>
        )}
      </div>
    </article>
  );
}
