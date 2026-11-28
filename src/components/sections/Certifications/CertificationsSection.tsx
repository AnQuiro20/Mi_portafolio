"use client";

import { useCallback, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { CertificationList } from "@/components/sections/Certifications/CertificationList";
import { Button } from "@/components/ui/Button";
import { Lightbox } from "@/components/ui/Lightbox";
import { Section } from "@/components/ui/Section";
import { CERTIFICATIONS } from "@/constants/certifications";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { formatMessage } from "@/lib/format";
import type { CertificationData } from "@/types/content";
import styles from "@/components/sections/Certifications/Certifications.module.css";

const FEATURED = CERTIFICATIONS.filter((cert) => cert.featured);
const REST = CERTIFICATIONS.filter((cert) => !cert.featured);

interface CertificationsSectionProps {
  locale: Locale;
  copy: Dictionary["certifications"];
}

export function CertificationsSection({ locale, copy }: CertificationsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<CertificationData | null>(null);
  const closeLightbox = useCallback(() => setSelected(null), []);

  return (
    <Section id="certifications" title={copy.title} intro={copy.intro}>
      <CertificationList items={FEATURED} locale={locale} titles={copy.items} onSelect={setSelected} />
      {showAll && (
        <CertificationList
          id="certs-more"
          items={REST}
          locale={locale}
          titles={copy.items}
          onSelect={setSelected}
          continued
        />
      )}

      <Button
        variant="quiet"
        className={styles.toggle}
        aria-expanded={showAll}
        aria-controls="certs-more"
        onClick={() => setShowAll((open) => !open)}
        icon={<FaChevronDown aria-hidden className={showAll ? styles.chevronOpen : undefined} />}
      >
        {showAll ? copy.showLess : formatMessage(copy.showMore, { count: REST.length })}
      </Button>

      <Lightbox
        image={selected ? { src: asset(selected.image), alt: copy.items[selected.id] } : null}
        closeLabel={copy.close}
        onClose={closeLightbox}
      />
    </Section>
  );
}
