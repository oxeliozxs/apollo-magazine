export type Accent = "signal" | "gold" | "teal";

export interface Issue {
  number: number;
  title: string;
  season: string;
  accent: Accent;
  gradientFrom: string;
  gradientTo: string;
  coverImage: string;
  titleEn?: string;
  seasonEn?: string;
  summary?: string;
  summaryEn?: string;
  purchaseUrl?: string;
  publishedAt?: string;
  coverReference?: string;
  coverHighRes?: string;
}

export const accentHex: Record<Accent, string> = {
  signal: "#E63462",
  gold: "#D8A93B",
  teal: "#1F8C82",
};

const issue41: Issue = {
  number: 41,
  title: "Une Affaire de Goûts",
  season: "Été 2026",
  seasonEn: "Summer 2026",
  titleEn: "A Matter of Taste",
  publishedAt: "2026-07-16",
  summary: "Le goût comme expression de soi : une invitation à cultiver sa singularité.",
  summaryEn: "Taste as self-expression: an invitation to cultivate individuality.",
  accent: "signal",
  gradientFrom: "#1A0A12",
  gradientTo: "#E63462",
  coverImage: "/new-apollo-magazine-41-3-732x856.webp",
};

export const issues: Issue[] = [
  {
    number: 42,
    title: "Le nouveau numéro",
    titleEn: "The new issue",
    season: "Décembre 2026",
    seasonEn: "December 2026",
    publishedAt: "2026-12-16",
    accent: "signal",
    gradientFrom: "#0B0B0E",
    gradientTo: "#E63462",
    coverImage: "", // Ajouter la couverture officielle du N°42 dans public/, puis renseigner son chemin.
    summary: "Le nouveau numéro d'Apollo Magazine est paru. Retrouvez un regard indépendant sur le style et les masculinités contemporaines.",
    summaryEn: "The new issue of Apollo Magazine is out: an independent perspective on style and contemporary masculinities.",
    purchaseUrl: "https://www.journaux.fr/produits/presse/Presse-Masculine-59/",
  },
  issue41,
  {
    number: 40,
    title: "Soft Power",
    season: "Hiver 2025—2026",
    accent: "teal",
    gradientFrom: "#123B39",
    gradientTo: "#1F8C82",
    coverImage: "/apollo-magazine-numero-40-1-1831x775.webp",
  },
  {
    number: 39,
    title: "C’était mieux après",
    titleEn: "It Was Better After",
    season: "Printemps 2025",
    seasonEn: "Spring 2025",
    accent: "gold",
    gradientFrom: "#3A2C10",
    gradientTo: "#D8A93B",
    coverImage: "/apollo-magazine-numero-39-1-1831x775.webp",
    coverReference: "https://models.com/work/apollo-magazine-apollo-magazine-39-ss-25-cover-by-pierre-emile-havette",
  },
  {
    number: 38,
    title: "Performance",
    season: "Hiver 2024",
    accent: "teal",
    gradientFrom: "#0F3634",
    gradientTo: "#3BB8AC",
    coverImage: "/apollo-magazine-numero-38-1-1831x775.webp",
    coverReference: "https://models.com/work/apollo-magazine-apollo-magazine-38-winter-2024-cover",
  },
  {
    number: 37,
    title: "S'aimer Encore",
    season: "Été 2024",
    accent: "signal",
    gradientFrom: "#3A0F1C",
    gradientTo: "#E63462",
    coverImage: "/apollo-magazine-numero-37-1831x775.webp",
    coverReference: "https://models.com/work/apollo-magazine-summer-24-cover",
  },
  {
    number: 36,
    title: "Le Temps Déborde",
    season: "Hiver 2023–2024",
    accent: "signal",
    gradientFrom: "#241322",
    gradientTo: "#7C5CBF",
    coverImage: "/apollo-magazine-numero-36-1831x775.webp",
    coverReference: "https://models.com/work/apollo-magazine-cover-by-amlie-ambroise",
    coverHighRes: "https://i.mdel.net/i/db/2023/11/2104414/2104414-800w.jpg",
  },
  {
    number: 35,
    title: "La Quête",
    titleEn: "The Quest",
    season: "Été 2023",
    accent: "gold",
    gradientFrom: "#123244",
    gradientTo: "#3FA6C7",
    coverImage: "/apollo-magazine-numero-35-1831x775.webp",
  },
  {
    number: 34,
    title: "Des objets & des lieux",
    titleEn: "Objects & Places",
    season: "Topologie — Printemps 2023",
    accent: "signal",
    gradientFrom: "#341808",
    gradientTo: "#E67A3F",
    coverImage: "/apollo-magazine-numero-34-1-1831x775.webp",
  },
  {
    number: 33,
    title: "No Diktat",
    season: "Automne–Hiver 2022–2023",
    accent: "gold",
    gradientFrom: "#2A2A0C",
    gradientTo: "#C9B23A",
    coverImage: "/apollo-magazine-numero-33-1-1831x775.webp",
  },
];

// Une seule collection : le numéro le plus élevé est toujours en Hero.
export const publishedIssues = [...issues].sort((a, b) => b.number - a.number);
export const latestIssue = publishedIssues[0];
export const archiveIssues = publishedIssues.slice(1);

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Le numéro", href: "#numero" },
  { label: "Archives", href: "#archives" },
  { label: "La revue", href: "#manifeste" },
  { label: "Suivre", href: "#suivre" },
];

