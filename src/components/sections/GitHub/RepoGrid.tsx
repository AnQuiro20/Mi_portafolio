"use client";

import type { CSSProperties } from "react";
import { FaRegStar } from "react-icons/fa6";
import { GITHUB_CONFIG, LANGUAGE_COLORS } from "@/constants/github";
import { CONTACT } from "@/constants/site";
import { useGitHubRepos } from "@/hooks/useGitHubRepos";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { formatRelativeTime } from "@/lib/format";
import styles from "@/components/sections/GitHub/GitHub.module.css";

interface RepoGridProps {
  locale: Locale;
  copy: Dictionary["github"];
}

const SKELETON_COUNT = 3;

export function RepoGrid({ locale, copy }: RepoGridProps) {
  const state = useGitHubRepos();

  if (state.status === "loading") {
    return (
      <div className={styles.grid} aria-busy="true" aria-label={copy.loading}>
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <div key={index} className={`${styles.repo} ${styles.skeleton}`} />
        ))}
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className={styles.grid}>
        <a
          className={styles.repo}
          href={`${CONTACT.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.name}>{copy.fallbackTitle}</span>
          <span className={styles.description}>{copy.fallbackDescription}</span>
        </a>
      </div>
    );
  }

  return (
    <ul className={styles.grid} aria-label={`${GITHUB_CONFIG.user} — ${copy.title}`}>
      {state.repos.map((repo) => (
        <li key={repo.id}>
          <a className={styles.repo} href={repo.url} target="_blank" rel="noopener noreferrer">
            <span className={styles.name}>{repo.name}</span>
            <span className={styles.description}>{repo.description}</span>
            <span className={styles.meta}>
              {repo.language && (
                <span
                  className={styles.language}
                  style={{ "--lang-color": LANGUAGE_COLORS[repo.language] ?? "var(--sage)" } as CSSProperties}
                >
                  {repo.language}
                </span>
              )}
              {repo.stars > 0 && (
                <span aria-label={`${repo.stars} ${copy.stars}`}>
                  <FaRegStar aria-hidden /> {repo.stars}
                </span>
              )}
              <span>{formatRelativeTime(repo.pushedAt, locale)}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
