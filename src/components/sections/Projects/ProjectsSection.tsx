import { CaseStudyCard } from "@/components/sections/Projects/CaseStudyCard";
import { MinorProjectList } from "@/components/sections/Projects/MinorProjectList";
import { ProjectTileCard } from "@/components/sections/Projects/ProjectTileCard";
import { Section } from "@/components/ui/Section";
import { CASE_STUDIES, MINOR_PROJECTS, PROJECT_TILES } from "@/constants/projects";
import type { Dictionary } from "@/i18n/types";
import styles from "@/components/sections/Projects/Projects.module.css";

export function ProjectsSection({ copy }: { copy: Dictionary["projects"] }) {
  return (
    <Section id="work" title={copy.title} intro={copy.intro} divided>
      {CASE_STUDIES.map((project) => (
        <CaseStudyCard
          key={project.id}
          project={project}
          copy={copy.cases[project.id]}
          openDemoLabel={copy.openDemo}
          viewCodeLabel={copy.viewCode}
        />
      ))}

      <div className={styles.tiles}>
        {PROJECT_TILES.map((tile) => (
          <ProjectTileCard key={tile.id} tile={tile} copy={copy.tiles[tile.id]} viewCodeLabel={copy.viewCode} />
        ))}
      </div>

      <h3 className={styles.subtitle}>{copy.otherTitle}</h3>
      <MinorProjectList projects={MINOR_PROJECTS} copy={copy.minor} />
    </Section>
  );
}
