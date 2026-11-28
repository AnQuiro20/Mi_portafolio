export const GITHUB_CONFIG = {
  user: "AnQuiro20",
  maxRepos: 6,
  /** Repos que no se muestran en la lista en vivo (perfil, este sitio y forks). */
  hiddenRepos: ["AnQuiro20", "Mi_portafolio", "BaseProyectos"],
  contributionChartColor: "13453B",
  apiUrl: "https://api.github.com",
} as const;

/** Colores oficiales de lenguajes en GitHub (linguist). */
export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "C#": "#178600",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#663399",
  "Jupyter Notebook": "#DA5B0B",
};
