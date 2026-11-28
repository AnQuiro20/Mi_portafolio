"use client";

import { FaEnvelope, FaGithub, FaLinkedinIn, FaRegCopy } from "react-icons/fa6";
import { Toast } from "@/components/ui/Toast";
import { CONTACT } from "@/constants/site";
import { useToast } from "@/hooks/useToast";
import type { Dictionary } from "@/i18n/types";
import styles from "@/components/sections/Contact/Contact.module.css";

export function ContactLinks({ copy }: { copy: Dictionary["contact"] }) {
  const toast = useToast();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      toast.show(copy.copied);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  }

  return (
    <>
      <ul className={styles.links}>
        <li>
          <a href={`mailto:${CONTACT.email}`}>
            <FaEnvelope aria-hidden /> {CONTACT.email}
          </a>
          <button type="button" className={styles.copy} aria-label={copy.copyEmail} onClick={copyEmail}>
            <FaRegCopy aria-hidden />
          </button>
        </li>
        <li>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn aria-hidden /> LinkedIn
          </a>
        </li>
        <li>
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden /> {CONTACT.githubLabel}
          </a>
        </li>
      </ul>
      <Toast message={toast.message} />
    </>
  );
}
