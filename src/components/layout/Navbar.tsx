"use client";

import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { SECTION_ORDER, SITE } from "@/constants/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/cn";
import styles from "@/components/layout/Navbar.module.css";

interface NavbarProps {
  locale: Locale;
  copy: Dictionary["nav"];
}

const CTA_SECTION = "contact";

export function Navbar({ locale, copy }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useScrolled();
  const activeSection = useActiveSection(SECTION_ORDER);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={cn(styles.nav, isScrolled && styles.scrolled)} aria-label={copy.home}>
      <div className={cn("wrap", styles.inner)}>
        <a href="#top" className={styles.logo} onClick={closeMenu}>
          {SITE.shortName}
        </a>

        <div className={styles.end}>
          <ul id="nav-menu" className={cn(styles.menu, isMenuOpen && styles.menuOpen)}>
            {SECTION_ORDER.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={closeMenu}
                  aria-current={activeSection === id ? "true" : undefined}
                  className={cn(styles.link, id === CTA_SECTION && styles.cta, activeSection === id && styles.active)}
                >
                  {copy.sections[id]}
                </a>
              </li>
            ))}
          </ul>

          <LanguageSwitcher locale={locale} label={copy.language} />

          <button
            type="button"
            className={styles.toggle}
            aria-controls="nav-menu"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
      </div>
    </nav>
  );
}
