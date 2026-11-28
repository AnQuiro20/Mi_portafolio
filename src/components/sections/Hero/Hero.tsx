import Image from "next/image";
import { FaDownload, FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import profilePhoto from "@/assets/foto-perfil.jpg";
import { Button } from "@/components/ui/Button";
import { CONTACT, SITE } from "@/constants/site";
import type { Dictionary } from "@/i18n/types";
import { asset } from "@/lib/asset";
import styles from "@/components/sections/Hero/Hero.module.css";

const SOCIAL_LINKS = [
  { label: "GitHub", href: CONTACT.github, Icon: FaGithub, external: true },
  { label: "LinkedIn", href: CONTACT.linkedin, Icon: FaLinkedinIn, external: true },
  { label: CONTACT.email, href: `mailto:${CONTACT.email}`, Icon: FaEnvelope, external: false },
];

export function Hero({ copy }: { copy: Dictionary["hero"] }) {
  const [firstName, ...lastNames] = SITE.name.split(" ");

  return (
    <header id="top" className={styles.hero}>
      <div className="wrap">
        <div className={styles.grid}>
          <div>
            <h1 className={styles.name}>
              {firstName}
              <br />
              {lastNames.join(" ")}
            </h1>
            <p className={styles.role}>{copy.role}</p>
          </div>
          <Image src={profilePhoto} alt={copy.photoAlt} className={styles.photo} priority />
        </div>

        <div className={styles.bottom}>
          <p className={styles.summary}>{copy.summary}</p>
          <div className={styles.actions}>
            <Button href="#work">{copy.ctaProjects}</Button>
            <Button href={asset(SITE.cvPath)} variant="quiet" icon={<FaDownload aria-hidden />} download>
              {copy.ctaCv}
            </Button>
            <ul className={styles.social} aria-label={copy.socialLabel}>
              {SOCIAL_LINKS.map(({ label, href, Icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
