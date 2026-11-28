import { FaGithub } from "react-icons/fa6";
import { BulletList } from "@/components/ui/BulletList";
import type { ProjectTileCopy } from "@/i18n/types";
import { cn } from "@/lib/cn";
import type { ProjectTileData } from "@/types/content";
import styles from "@/components/sections/Projects/Projects.module.css";

interface ProjectTileCardProps {
  tile: ProjectTileData;
  copy: ProjectTileCopy;
  viewCodeLabel: string;
}

export function ProjectTileCard({ tile, copy, viewCodeLabel }: ProjectTileCardProps) {
  return (
    <article id={tile.id} className={cn(styles.tile, styles[tile.theme])}>
      <p className={styles.tileContext}>{copy.context}</p>
      <h3 className={styles.tileName}>{tile.name}</h3>
      <p className={styles.tileSummary}>{copy.summary}</p>
      <BulletList items={copy.highlights} tone="light" className={styles.tileList} />
      <p className={styles.tileStack}>{tile.technologies.join(", ")}</p>
      <a href={tile.repository} target="_blank" rel="noopener noreferrer" className={styles.tileLink}>
        <FaGithub aria-hidden /> {viewCodeLabel}
      </a>
    </article>
  );
}
