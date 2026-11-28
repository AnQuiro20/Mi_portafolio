import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import { SKILL_GROUPS } from "@/constants/skills";
import type { Dictionary } from "@/i18n/types";
import styles from "@/components/sections/Skills/Skills.module.css";

export function SkillsSection({ copy }: { copy: Dictionary["skills"] }) {
  return (
    <Section id="skills" title={copy.title} intro={copy.intro} divided>
      <div className={styles.grid}>
        {SKILL_GROUPS.map(({ id, evidenceKind }) => {
          const group = copy.groups[id];
          return (
            <article key={id} className={styles.skill}>
              <h3>{group.title}</h3>
              <p className={styles.description}>
                <RichText text={group.description} />
              </p>
              <p className={styles.evidence}>
                <span>{copy.evidenceLabel[evidenceKind]}</span> {group.evidence.join(", ")}
              </p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
