import type { Metadata } from "next";
import EditorialHome from "@/components/EditorialHome";

export const metadata: Metadata = {
  title: "Independent men's lifestyle magazine",
  description: "Fashion, culture and society. Discover the latest issue of Apollo Magazine and explore its archive.",
  alternates: { canonical: "/en", languages: { fr: "/", en: "/en" } },
  openGraph: { locale: "en_GB", title: "Apollo Magazine", description: "An independent perspective on contemporary masculinities." },
};
export default function EnglishHome() { return <EditorialHome lang="en" />; }
