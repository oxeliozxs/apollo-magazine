import type { Metadata } from "next";
import EditorialHome from "@/components/EditorialHome";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
};
export default function Home() { return <EditorialHome lang="fr" />; }
