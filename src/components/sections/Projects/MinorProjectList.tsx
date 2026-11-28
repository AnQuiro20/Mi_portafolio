import type { MinorProjectCopy } from "@/i18n/types";
import type { MinorProjectData, MinorProjectId } from "@/types/content";
import styles from "@/components/sections/Projects/Projects.module.css";

interface MinorProjectListProps {
  projects: MinorProjectData[];
  copy: Record<MinorProjectId, MinorProjectCopy>;
}

export function MinorProjectList({ projects, copy }: MinorProjectListProps) {
  return (
    <ul className={styles.minor}>
      {projects.map((project) => (
        <li key={project.id}>
          <a href={project.repository} target="_blank" rel="noopener noreferrer">
            <strong>{copy[project.id].name}</strong>
            <span>{copy[project.id].summary}</span>
            <em>{project.technologies.join(", ")}</em>
          </a>
        </li>
      ))}
    </ul>
  );
}
