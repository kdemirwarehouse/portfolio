export const languageColors: Record<string, string> = {
  Python: "#3572A5",
  "C#": "#178600",
  Java: "#b07219",
  "Jupyter Notebook": "#DA5B0B",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Rust: "#dea584",
  Shell: "#89e051",
  SQL: "#e38c00",
};

export function languageColor(language: string | null): string {
  if (!language) return "#8a7f72";
  return languageColors[language] ?? "#b9a58a";
}
