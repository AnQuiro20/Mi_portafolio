import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { formatList } from "@/lib/format";
import type { CertificationData, CertificationId } from "@/types/content";
import styles from "@/components/sections/Certifications/Certifications.module.css";

interface CertificationListProps {
  id?: string;
  items: CertificationData[];
  locale: Locale;
  titles: Record<CertificationId, string>;
  onSelect: (certification: CertificationData) => void;
  /** Continúa una lista anterior (sin espacio superior). */
  continued?: boolean;
}

export function CertificationList({ id, items, locale, titles, onSelect, continued = false }: CertificationListProps) {
  return (
    <ul id={id} className={cn(styles.list, continued && styles.continued)}>
      {items.map((cert) => (
        <li key={cert.id}>
          <button type="button" className={styles.item} onClick={() => onSelect(cert)}>
            <span className={styles.title}>{titles[cert.id]}</span>
            <span className={styles.meta}>
              {formatList(cert.issuers, locale)}, {cert.year}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
