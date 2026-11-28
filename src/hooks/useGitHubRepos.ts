"use client";

import { useEffect, useState } from "react";
import { fetchRecentRepos } from "@/lib/github";
import type { GitHubRepo } from "@/types/content";

export type GitHubReposState =
  | { status: "loading" }
  | { status: "success"; repos: GitHubRepo[] }
  | { status: "error" };

/** Carga en el navegador los repos más recientes; si la API falla, devuelve "error". */
export function useGitHubRepos(): GitHubReposState {
  const [state, setState] = useState<GitHubReposState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    fetchRecentRepos(controller.signal)
      .then((repos) => setState(repos.length ? { status: "success", repos } : { status: "error" }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.warn("GitHub API no disponible:", error);
        setState({ status: "error" });
      });

    return () => controller.abort();
  }, []);

  return state;
}
