import { cn } from "@/lib/cn";
import { RichText } from "@/components/ui/RichText";
import type { RichText as RichTextValue } from "@/i18n/types";
import styles from "@/components/ui/BulletList.module.css";

interface BulletListProps {
  items: RichTextValue[];
  /** "light" para fondos oscuros. */
  tone?: "dark" | "light";
  className?: string;
}

export function BulletList({ items, tone = "dark", className }: BulletListProps) {
  return (
    <ul className={cn(styles.list, styles[tone], className)}>
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}
