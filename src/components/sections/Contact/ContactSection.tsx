import { ContactForm } from "@/components/sections/Contact/ContactForm";
import { ContactLinks } from "@/components/sections/Contact/ContactLinks";
import type { Dictionary } from "@/i18n/types";
import styles from "@/components/sections/Contact/Contact.module.css";

export function ContactSection({ copy }: { copy: Dictionary["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.contact}>
      <div className={`wrap ${styles.layout}`}>
        <div>
          <h2 id="contact-title" className={styles.title}>
            {copy.title}
          </h2>
          <p className={styles.lead}>{copy.lead}</p>
          <ContactLinks copy={copy} />
        </div>
        <ContactForm copy={copy} />
      </div>
    </section>
  );
}
