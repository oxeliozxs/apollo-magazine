import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Instagram } from "lucide-react";
import { accentHex, archiveIssues, latestIssue, type Issue } from "@/lib/data";

type Lang = "fr" | "en";
const englishSeasons: Record<number, string> = {
  40: "Winter 2025–2026", 39: "Summer 2025", 38: "Winter 2024",
  37: "Summer 2024", 36: "Winter 2023–2024", 35: "Summer 2023",
  34: "Spring 2023", 33: "Autumn–Winter 2022–2023",
};
const englishTitles: Record<number, string> = {
  40: "Soft Power", 39: "After, Better", 38: "Performance",
  37: "To Love Again", 36: "Time Overflows", 35: "Side by Side",
  34: "Objects & Places", 33: "No Diktat",
};

function Cover({ issue, lang, hero = false }: { issue: Issue; lang: Lang; hero?: boolean }) {
  const alt = lang === "en" ? `Apollo Magazine issue ${issue.number} cover` : `Couverture Apollo Magazine n°${issue.number}`;
  if (!issue.coverImage) return (
    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-bone/20 bg-ink px-6 text-center">
      <span className="font-display text-[clamp(4rem,13vw,10rem)] leading-none text-bone">{issue.number}</span>
      <span className="mt-4 text-xs uppercase tracking-widest text-bone/65">{lang === "fr" ? "Couverture officielle à venir" : "Official cover pending"}</span>
    </div>
  );
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden">
      {issue.number === 41 ? (
        <Image src={issue.coverImage} alt={alt} width={732} height={856} priority={hero}
          sizes={hero ? "(max-width: 768px) 90vw, 48vw" : "(max-width: 640px) 45vw, 30vw"}
          className="absolute max-w-none h-auto w-[158%] left-[-38%] top-[-41%]" />
      ) : (
        <Image src={issue.coverImage} alt={alt} fill priority={hero}
          sizes={hero ? "(max-width: 768px) 90vw, 48vw" : "(max-width: 640px) 45vw, 30vw"}
          className={hero ? "object-contain" : "object-cover object-center"} />
      )}
    </div>
  );
}

export default function EditorialHome({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const t = (f: string, e: string) => fr ? f : e;
  const title = (issue: Issue) => fr ? issue.title : issue.titleEn || englishTitles[issue.number] || issue.title;
  const season = (issue: Issue) => fr ? issue.season : issue.seasonEn || englishSeasons[issue.number] || issue.season;
  const instagram = "https://www.instagram.com/apollo_magazine/";
  const nav = [
    { href: "#numero", label: t("Le numéro", "Latest issue") },
    { href: "#revue", label: t("La revue", "The magazine") },
    { href: "#archives", label: t("Archives", "Archive") },
    { href: "#suivre", label: t("Suivre", "Follow") },
  ];
  const pillars = [
    { name: t("Mode & style", "Fashion & style"), copy: t("Le vêtement comme expression personnelle, à distance des uniformes et des tendances imposées.", "Clothing as a form of personal expression, beyond uniforms and imposed trends.") },
    { name: t("Société", "Society"), copy: t("Des perspectives sur les identités masculines, leurs transformations et leurs contradictions.", "Perspectives on masculine identities, their transformations and their contradictions.") },
    { name: t("Culture & art de vivre", "Culture & lifestyle"), copy: t("Des regards curieux sur la création, les idées et les façons d'habiter le monde.", "Curious perspectives on creativity, ideas and ways of inhabiting the world.") },
  ];

  return (
    <div lang={lang} id="top" className="bg-ink text-bone">
      <header className="sticky top-0 z-50 border-b border-bone/10 bg-ink/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-4 sm:px-8 lg:px-12">
          <a href="#top" aria-label="Apollo Magazine" className="shrink-0">
            <Image src="/Logo_Appolo-Magazine-Wh.png" width={240} height={60} alt="Apollo Magazine" className="h-auto w-44 sm:w-56 lg:w-64" priority />
          </a>
          <nav aria-label={t("Navigation principale","Main navigation")} className="order-3 flex w-full flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-wider sm:order-none sm:w-auto lg:gap-8">
            {nav.map(item => <a key={item.href} href={item.href} className="transition-colors hover:text-signal">{item.label}</a>)}
          </nav>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Link href="/" hrefLang="fr" aria-current={fr ? "page" : undefined} className={fr ? "text-bone underline underline-offset-4" : "text-bone/55 hover:text-bone"}>FR</Link>
            <span className="text-bone/30">/</span>
            <Link href="/en" hrefLang="en" aria-current={!fr ? "page" : undefined} className={!fr ? "text-bone underline underline-offset-4" : "text-bone/55 hover:text-bone"}>EN</Link>
          </div>
        </div>
      </header>
      <main>
        <section id="numero" className="scroll-mt-32">
          <div className="mx-auto grid max-w-[1600px] lg:min-h-[min(810px,calc(100svh-76px))] lg:grid-cols-[0.86fr_1.14fr]">
            <div className="flex flex-col justify-center px-6 py-14 sm:p-10 lg:px-12 lg:py-16 xl:pl-20">
              <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-signal"><span className="h-2 w-2 rounded-full bg-signal"/>{t("À la une", "Latest issue")} • {season(latestIssue)}</div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-bone/60">N° {latestIssue.number}</p>
              <h1 className="mt-3 font-display text-[clamp(2.6rem,6.1vw,6.3rem)] leading-[0.96] tracking-tight">{title(latestIssue)}</h1>
              <p className="mt-7 max-w-[42ch] text-base leading-relaxed text-bone/75 sm:text-lg">{fr ? latestIssue.summary : latestIssue.summaryEn}</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                {latestIssue.purchaseUrl && <a href={latestIssue.purchaseUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 rounded-full bg-signal px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-ink">{t("Trouver le numéro", "Find the issue")} <ArrowUpRight size={17}/></a>}
                <a href="#archives" className="inline-flex items-center gap-2 border-b border-bone/50 pb-1 text-xs font-semibold uppercase tracking-wider hover:border-signal hover:text-signal">{t("Explorer les archives", "Explore the archive")} <ArrowDown size={14}/></a>
              </div>
              <p className="mt-12 border-t border-bone/15 pt-5 text-xs uppercase tracking-[0.18em] text-bone/50">{t("Édition internationale · Depuis 2011", "International edition · Since 2011")}</p>
            </div>
            <div className="relative flex min-h-0 items-center justify-center overflow-hidden px-6 py-8 sm:px-12 lg:py-12" style={{ backgroundColor: accentHex[latestIssue.accent] }}>
              <div className="relative w-full max-w-[560px] drop-shadow-[0_26px_40px_rgba(0,0,0,0.28)]"><Cover issue={latestIssue} lang={lang} hero/></div>
            </div>
          </div>
        </section>

        <section id="revue" className="scroll-mt-32 bg-paper text-ink">
          <div className="mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-20 lg:py-24">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-ink/60">{t("La revue", "The magazine")} — Since 2011</p>
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
              <h2 className="font-display text-[clamp(2.5rem,5.8vw,5.6rem)] leading-[0.98] tracking-tight">{t("Parce que l’homme est pluriel.", "Because men contain multitudes.")}</h2>
              <div className="flex flex-col justify-end gap-5 text-base leading-relaxed text-ink/75 lg:text-lg">
                <p>{t("Apollo est un magazine indépendant consacré au lifestyle masculin. À la croisée de la mode, de la société et de la culture, il défend un regard ouvert sur les hommes d’aujourd’hui.", "Apollo is an independent men's lifestyle magazine. At the intersection of fashion, society and culture, it embraces an open perspective on men today.")}</p>
                <p>{t("Un espace pour les différences, la curiosité et la liberté d’expression. Le style n’est pas une règle : c’est une manière de regarder le monde.", "A space for difference, curiosity and freedom of expression. Style is not a rule: it is a way of seeing the world.")}</p>
              </div>
            </div>
            <div className="mt-14 grid gap-8 border-t border-ink/20 pt-9 sm:grid-cols-3">
              {pillars.map(p => <article key={p.name}><h3 className="font-display text-xl">{p.name}</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">{p.copy}</p></article>)}
            </div>
          </div>
        </section>

        <section id="archives" className="scroll-mt-32 mx-auto max-w-[1600px] px-6 py-16 sm:px-10 lg:px-20 lg:py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5 border-b border-bone/20 pb-7">
            <div><p className="mb-3 text-xs uppercase tracking-widest text-signal">{t("La collection", "The collection")}</p><h2 className="font-display text-[clamp(2.7rem,6vw,5.5rem)] leading-none tracking-tight">{t("Les archives", "The archive")}</h2></div>
            <p className="max-w-[35ch] text-sm leading-relaxed text-bone/70">{t("Retrouvez les éditions qui ont façonné le regard d’Apollo, numéro après numéro.", "Revisit the editions that have shaped Apollo’s perspective, issue by issue.")}</p>
          </div>
          <div className="grid gap-x-6 gap-y-14 grid-cols-2 md:grid-cols-3 lg:gap-x-10">
            {archiveIssues.map(issue => (
              <article key={issue.number} className="group min-w-0">
                <div className="overflow-hidden bg-bone/5"><div className="transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none"><Cover issue={issue} lang={lang}/></div></div>
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-semibold uppercase tracking-widest"><span style={{color:accentHex[issue.accent]}}>N° {issue.number}</span><span className="text-bone/60">{season(issue)}</span></div>
                <h3 className="mt-2 font-display text-xl leading-tight sm:text-2xl lg:text-3xl">{title(issue)}</h3>
                {(fr ? issue.summary : issue.summaryEn) && <p className="mt-3 text-sm text-bone/65">{fr ? issue.summary : issue.summaryEn}</p>}
                {issue.purchaseUrl && <a href={issue.purchaseUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bone hover:text-signal">{t("Trouver le numéro", "Find the issue")} <ArrowUpRight size={14}/></a>}
              </article>
            ))}
          </div>
        </section>

        <section id="suivre" className="scroll-mt-32 border-t border-bone/15">
          <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-end lg:px-20 lg:py-20">
            <div><p className="mb-3 text-xs uppercase tracking-widest text-signal">{t("Suivre Apollo", "Follow Apollo")}</p><h2 className="max-w-xl font-display text-4xl leading-none sm:text-5xl">{t("Ne manquez aucun numéro.", "Never miss an issue.")}</h2><p className="mt-5 max-w-md text-sm leading-relaxed text-bone/70">{t("Retrouvez les actualités de la revue, ses prochaines parutions et ses inspirations sur Instagram.", "Follow the magazine’s news, upcoming issues and inspirations on Instagram.")}</p></div>
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-full border border-bone/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition hover:bg-bone hover:text-ink"><Instagram size={18}/> @apollo_magazine <ArrowUpRight size={16}/></a>
          </div>
        </section>
      </main>
      <footer className="border-t border-bone/15 px-6 py-8 text-xs text-bone/60 sm:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4"><span>© {new Date().getFullYear()} Apollo Magazine</span><a href="#top" className="uppercase tracking-wider hover:text-bone">{t("Retour en haut", "Back to top")} ↑</a></div>
      </footer>
    </div>
  );
}
