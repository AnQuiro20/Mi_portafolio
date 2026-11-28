import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";
import styles from "@/components/sections/About/About.module.css";

export function AboutSection({ copy }: { copy: Dictionary["about"] }) {
  return (
    <Section id="about" title={copy.title} tone="sage">
      <div className={styles.layout}>
        <div className={styles.text}>
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>

        <dl className={styles.facts}>
          {copy.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              {fact.lines.map((line) => (
                <dd key={line.text} className={cn(line.emphasis && styles.emphasis)}>
                  {line.text}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
