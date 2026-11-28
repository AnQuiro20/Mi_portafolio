import { SITE } from "@/constants/site";
import type { Dictionary } from "@/i18n/types";
import styles from "@/components/layout/Footer.module.css";

export function Footer({ copy }: { copy: Dictionary["footer"] }) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <p>
          © {year} {SITE.name}
        </p>
        <p>{copy.location}</p>
        <a href="#top" className={styles.top}>
          {copy.backToTop}
        </a>
      </div>
    </footer>
  );
}
