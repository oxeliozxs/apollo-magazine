"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { archiveIssues, latestIssue, type Issue } from "@/lib/data";

type Lang = "fr" | "en";
// Isolate the crossed keys inside the original 4423 × 355 masthead.
const keysMask = 'url("/Logo_Appolo-Magazine-Wh.png") -8.099em -0.194em / 19.065em auto no-repeat';

const palette: Record<number, string> = { 42: "#57C7F4", 41: "#E6CF4B", 40: "#78B9CB", 39: "#C89B55", 38: "#7FB9A6", 37: "#D56094", 36: "#B7AE95", 35: "#A8BCC7", 34: "#E874A2", 33: "#C26A64" };
const englishSeasons: Record<number, string> = { 40: "Winter 2025–2026", 39: "Spring 2025", 38: "Winter 2024", 37: "Summer 2024", 36: "Winter 2023–2024", 35: "Summer 2023", 34: "Spring 2023", 33: "Autumn–Winter 2022–2023" };
const englishTitles: Record<number, string> = { 40: "Soft Power", 37: "To Love Again", 36: "Time Overflows", 35: "The Quest", 34: "Objects & Places", 33: "No Diktat" };
const theme = (issue: Issue): CSSProperties => ({ "--issue-accent": palette[issue.number] || "#D4C5A5" }) as CSSProperties;

function Cover({ issue, lang, hero = false }: { issue: Issue; lang: Lang; hero?: boolean }) {
  const [remoteFailed, setRemoteFailed] = useState(false);
  const remote = issue.coverHighRes && !remoteFailed;
  const alt = lang === "en" ? `Apollo Magazine issue ${issue.number} cover` : `Couverture Apollo Magazine n°${issue.number}`;
  if (!issue.coverImage) return (
    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-bone/20 bg-[#171719] px-5 text-center shadow-2xl">
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-bone/65">Apollo Magazine</span>
      <span className="mt-4 font-display text-6xl leading-none text-bone sm:text-7xl">N° {issue.number}</span>
      <span className="mt-5 max-w-[16ch] text-[10px] uppercase tracking-wider text-bone/60">{lang === "fr" ? "Couverture officielle à venir" : "Official cover pending"}</span>
    </div>
  );
  return (
    <div className="apollo-cover relative aspect-[0.79] w-full overflow-hidden">
      {remote ? <Image src={issue.coverHighRes!} alt={alt} fill unoptimized priority={hero} onError={() => setRemoteFailed(true)} className="object-contain" />
      : issue.number === 41 ? <Image src={issue.coverImage} alt={alt} width={732} height={856} unoptimized priority={hero} className="absolute left-[-36%] top-[-38%] h-auto w-[151%] max-w-none" style={{clipPath:"polygon(32.3% 27.3%,89.5% 32.5%,82% 93.6%,24.7% 88.4%)"}} />
      : <Image src={issue.coverImage} alt={alt} fill unoptimized priority={hero} className={issue.number===42?"object-contain":issue.number===40?"object-cover object-center":"scale-[1.10] object-cover object-center"} />}
    </div>
  );
}

export default function EditorialHome({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const t = (f: string, e: string) => fr ? f : e;
  const title = (issue: Issue) => fr ? issue.title : issue.titleEn || englishTitles[issue.number] || issue.title;
  const season = (issue: Issue) => fr ? issue.season : issue.seasonEn || englishSeasons[issue.number] || issue.season;
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState<Issue | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const instagram = "https://www.instagram.com/apollo_magazine/";
  const digital = [["PressReader","https://www.pressreader.com/fr/magazines/m/apollo-magazine-switzerland"],["Cafeyn","https://www.cafeyn.co/fr/magazines/apollo-magazine"]];
  const subscribe = "https://www.a2presse.fr/abonnement-magazine-apollo-magazine.html";
  const socials = [["YouTube","https://www.youtube.com/@apollo_magazine"],["TikTok","https://www.tiktok.com/@apollo_magazine"],["Pinterest","https://www.pinterest.com/apollomagazine_"],["X","https://x.com/apollo_magazine"],["Linktree","https://linktr.ee/apollo_magazine"]];
  const links = (items:string[][], heroLinks=false) => <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs text-bone/80">{items.map(([name,url])=><a key={url} href={url} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 transition-colors ${heroLinks?"hover:text-[#57C7F4] focus-visible:text-[#57C7F4]":"hover:text-bone"}`}>{name} ↗</a>)}</div>;
  const nav = [{href:"#numero",label:t("Le numéro","Latest issue")},{href:"#archives",label:t("Archives","Archive")},{href:"#revue",label:t("La revue","The magazine")},{href:"#suivre",label:t("Suivre","Follow")}];
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 26);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
    document.documentElement.lang = lang;
    return () => window.removeEventListener("scroll", onScroll);
  }, [lang]);
  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selected]);
  const closeIssue = () => { dialog.current?.close(); setSelected(null); };
  const reveal = reduced ? {} : {initial:{opacity:0,y:26},whileInView:{opacity:1,y:0},viewport:{once:true,amount:0.14},transition:{duration:0.62,ease:[0.16,1,0.3,1] as [number,number,number,number]}};

  return (
    <div lang={lang} id="top" className="bg-ink text-bone">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || menu ? "bg-ink/90 backdrop-blur-xl" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-10">
          <a href="#top" aria-label="Apollo Magazine" className="shrink-0 hover:opacity-80 transition-opacity"><Image src="/Logo_Appolo-Magazine-Wh.png" width={240} height={60} alt="Apollo Magazine" className="h-auto w-44 sm:w-56 lg:w-60" priority /></a>
          <nav aria-label={t("Navigation principale","Main navigation")} className="hidden items-center gap-8 lg:flex">
            {nav.map(item=><a key={item.href} href={item.href} className="group relative whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider text-bone/80 hover:text-bone transition-colors">{item.label}<span className="absolute -bottom-1.5 left-0 h-px w-0 bg-bone transition-all duration-300 group-hover:w-full"/></a>)}
          </nav>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold"><Link href="/" hrefLang="fr" aria-current={fr?"page":undefined} className={fr?"text-bone":"text-bone/45 hover:text-bone"}>FR</Link><span className="text-bone/25">/</span><Link href="/en" hrefLang="en" aria-current={!fr?"page":undefined} className={!fr?"text-bone":"text-bone/45 hover:text-bone"}>EN</Link></div>
            <a href={latestIssue.purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t("Acheter le n°","Buy issue ")}${latestIssue.number}`} className="hidden whitespace-nowrap rounded-full bg-bone px-5 py-2.5 text-[10px] font-bold uppercase tracking-wider text-ink transition hover:-translate-y-0.5 hover:bg-gold lg:block">N° {latestIssue.number}</a>
            <button type="button" onClick={()=>setMenu(v=>!v)} aria-label={menu?t("Fermer le menu","Close menu"):t("Ouvrir le menu","Open menu")} aria-expanded={menu} className="p-1 text-bone lg:hidden">{menu?<X size={23}/>:<Menu size={23}/>}</button>
          </div>
        </div>
        <AnimatePresence>{menu&&<motion.nav initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden bg-ink/95 px-6 lg:hidden"><div className="flex flex-col gap-5 py-6">{nav.map(item=><a key={item.href} href={item.href} onClick={()=>setMenu(false)} className="text-lg font-medium">{item.label}</a>)}</div></motion.nav>}</AnimatePresence>
      </header>

      <main>
        <section id="numero" className="relative overflow-hidden px-6 pb-11 pt-28 sm:px-10 sm:pt-28 lg:pb-14 lg:pt-28" style={theme(latestIssue)}>
          <div className="pointer-events-none absolute right-0 top-0 h-full w-[62%] opacity-35" style={{background:"radial-gradient(ellipse at 68% 53%, var(--issue-accent), transparent 62%)"}}/>
          <div className="relative mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <motion.div {...reveal} className="order-2 max-w-xl lg:order-1">
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--issue-accent)]">{t("En kiosque","New issue")} · {season(latestIssue)}</p>
              <h1 className="font-display text-[clamp(2.6rem,5.3vw,4.9rem)] leading-[0.99] tracking-tight">N° {latestIssue.number}<span className="mt-2 block text-[clamp(1.7rem,3.8vw,3.4rem)] text-bone/85">{title(latestIssue)}</span></h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/75 sm:text-base">{fr?latestIssue.summary:latestIssue.summaryEn}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {latestIssue.purchaseUrl&&<a href={latestIssue.purchaseUrl} target="_blank" rel="noopener noreferrer" className="apollo-cta apollo-cta-primary">{t("Acheter le magazine","Buy in print")} <ArrowUpRight size={16}/></a>}
                <a href="#archives" className="apollo-cta">{t("Voir les archives","View archive")} <ArrowDown size={16}/></a>
              </div>
              {links([[t("S’abonner","Subscribe"),subscribe],...digital],true)}
            </motion.div>
            <motion.div initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}} className="order-1 relative mx-auto w-[min(74%,250px)] sm:w-[290px] lg:order-2 lg:w-[min(100%,315px)]">
              <div className="pointer-events-none absolute -inset-x-14 top-[17%] h-[68%] rotate-[-10deg] rounded-[50%] bg-[var(--issue-accent)] opacity-[0.13] blur-2xl"/>
              <div className="relative drop-shadow-[0_23px_26px_rgba(0,0,0,.4)] transition-transform duration-500 hover:-translate-y-2"><Cover issue={latestIssue} lang={lang} hero/></div>
            </motion.div>
          </div>
        </section>

        <div aria-hidden className="flex overflow-hidden border-y border-bone/10 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-bone/35">
          <div className="flex w-max shrink-0 animate-marquee whitespace-nowrap">
            {Array.from({length:8},(_,i)=><span key={i} className="flex items-center gap-7 pr-7">{t("Parce que l’homme est pluriel","Because men contain multitudes")}<span className="block h-[1em] w-[1em] shrink-0 bg-white text-[18px]" style={{ WebkitMask: keysMask, mask: keysMask, clipPath: "polygon(0 0,100% 0,100% 86%,85% 100%,15% 100%,0 86%)" }} /></span>)}
          </div>
        </div>

        <section id="archives" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
          <motion.div {...reveal} className="mb-7 flex flex-wrap items-end justify-between gap-6 border-b border-bone/10 pb-7">
            <div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-teal">Depuis 2011</p><h2 className="font-display text-[clamp(2.6rem,6.2vw,5rem)] leading-none tracking-tight">{t("Les archives","The archive")}</h2></div>
            <p className="max-w-[35ch] text-sm leading-relaxed text-bone/65">{t("Chaque numéro, un regard différent. Redécouvrez les éditions d’Apollo.","Each issue, a different perspective. Rediscover the editions of Apollo.")}</p>
          </motion.div>
          <div className="apollo-stack">
            {archiveIssues.map((issue,index)=><article key={issue.number} className="apollo-stack-card relative isolate bg-ink" style={{...theme(issue),zIndex:index+1}}>
              <motion.div {...reveal} className={`group relative grid items-center gap-6 border-b border-bone/10 py-12 sm:grid-cols-2 sm:gap-14 lg:py-14 ${index%2===1?"apollo-reversed":""}`}>
                <div className={`order-2 ${index%2===1?"sm:order-2":"sm:order-1"}`}>
                  <div className="flex flex-wrap gap-3 text-[10px] font-semibold uppercase tracking-[0.19em]"><span className="text-[var(--issue-accent)]">N° {issue.number}</span><span className="text-bone/50">{season(issue)}</span></div>
                  <h3 className="mt-4 max-w-lg font-display text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.05] tracking-tight">{title(issue)}</h3>
                  {(fr?issue.summary:issue.summaryEn)&&<p className="mt-4 max-w-md text-sm leading-relaxed text-bone/65">{fr?issue.summary:issue.summaryEn}</p>}
                  <button type="button" onClick={()=>setSelected(issue)} className="apollo-cta mt-7">{t("Découvrir le numéro","Explore the issue")} <ArrowUpRight size={16}/></button>
                </div>
                <div className={`order-1 flex min-w-0 justify-center ${index%2===1?"sm:order-1":"sm:order-2"}`}>
                  <div className="relative w-[min(76%,248px)] sm:w-[min(100%,258px)] lg:w-[286px]">
                    <div className="pointer-events-none absolute -inset-12 rounded-[50%] bg-[var(--issue-accent)] opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-15"/>
                    <button type="button" onClick={()=>setSelected(issue)} aria-label={t("Découvrir","Explore")+" n°"+issue.number} className="relative block w-full transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-1.2deg] motion-reduce:transform-none"><Cover issue={issue} lang={lang}/></button>
                  </div>
                </div>
              </motion.div>
            </article>)}
          </div>
        </section>

        <section id="revue" className="scroll-mt-24 bg-paper text-ink">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
            <motion.div {...reveal} className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div><p className="mb-4 text-xs font-semibold uppercase tracking-widest text-ink/55">{t("La revue","The magazine")}</p><h2 className="font-display text-[clamp(2.1rem,4.3vw,3.8rem)] leading-[1.05] tracking-tight">{t("Parce que l’homme est pluriel.","Because men contain multitudes.")}</h2></div>
              <div className="self-end space-y-4 text-sm leading-relaxed text-ink/75 sm:text-base"><p>{t("Apollo est un magazine indépendant consacré au lifestyle masculin. À la croisée de la mode, de la société et de la culture, il défend un regard ouvert sur les hommes d’aujourd’hui.","Apollo is an independent men's lifestyle magazine. At the intersection of fashion, society and culture, it embraces an open perspective on men today.")}</p><p>{t("Qu’est-ce qui fait le goût d’un homme ? Dans Une Affaire de Goûts, le n°41, la question passe par les vêtements que l’on choisit et les codes que l’on détourne. Avec Performance et S’aimer encore, elle touche aussi au corps et à l’intime.","What shapes a man’s taste? In issue 41, A Matter of Taste, the question starts with the clothes we choose and the rules we bend. Performance and S’aimer encore take the conversation into the more intimate territory of how we see our bodies.")}</p><p>{t("Dans Bold, le n°42, Louis Peres porte son chapeau si bas que ses yeux disparaissent. Que reste-t-il du portrait quand on retire le regard ? C’est aussi par la photographie qu’Apollo explore la mode masculine et les façons d’être un homme aujourd’hui.","On the cover of Bold, issue 42, Louis Peres wears his hat so low that his eyes disappear. What happens to a portrait when we lose the sitter’s gaze? Photography is one way Apollo explores menswear and what it means to be a man today.")}</p></div>
            </motion.div>
            <div className="mt-12 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-3">
              {[[t("Mode","Fashion"),t("Le vestiaire comme moyen d’expression.","Clothing as a means of self-expression.")],[t("Société","Society"),t("Des identités et des regards au pluriel.","A multiplicity of identities and perspectives.")],[t("Culture","Culture"),t("La création, les idées et l’art de vivre.","Creativity, ideas and the art of living.")]].map(([label,copy])=><article key={label}><h3 className="font-display text-xl">{label}</h3><p className="mt-3 text-sm text-ink/65">{copy}</p></article>)}
            </div>
          </div>
        </section>
        <section id="suivre" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col items-start justify-between gap-8 px-6 py-16 sm:px-8 lg:flex-row lg:items-end lg:px-10">
          <div><p className="mb-3 text-[10px] uppercase tracking-widest text-gold">{t("Suivre Apollo","Follow Apollo")}</p><h2 className="max-w-lg font-display text-3xl leading-tight sm:text-4xl">{t("Ne manquez aucun numéro.","Never miss an issue.")}</h2><p className="mt-4 text-sm text-bone/65">{t("Les nouvelles parutions et les coulisses sur Instagram.","New issues and behind the scenes on Instagram.")}</p>
            <div style={theme(latestIssue)} className="mt-6 flex flex-wrap items-center gap-5">
              <a href={subscribe} target="_blank" rel="noopener noreferrer" className="apollo-cta apollo-cta-primary">{t("S’abonner à Apollo Magazine","Subscribe to Apollo Magazine")} <ArrowUpRight size={16}/></a>
              {latestIssue.purchaseUrl && <a href={latestIssue.purchaseUrl} target="_blank" rel="noopener noreferrer" className="text-xs underline underline-offset-4 hover:text-[#57C7F4]">{t("Acheter le n°","Buy issue ")}{latestIssue.number} ↗</a>}
            </div></div>
          <div><a href={instagram} target="_blank" rel="noopener noreferrer" style={theme(latestIssue)} className="apollo-cta"><Instagram size={18}/> @apollo_magazine <ArrowUpRight size={16}/></a>{links(socials)}</div>
        </section>
      </main>
      <footer className="border-t border-bone/10 px-6 py-6 text-xs text-bone/55 sm:px-10"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><span>© {new Date().getFullYear()} Apollo Magazine</span><a href="#top" className="uppercase tracking-wider hover:text-bone">{t("Retour en haut","Back to top")} ↑</a></div></footer>

      <dialog ref={dialog} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)closeIssue()}} className="apollo-dialog w-[min(92vw,780px)] max-h-[90vh] overflow-y-auto rounded-xl border border-bone/15 bg-ink p-0 text-bone shadow-2xl" aria-label={t("Détails du numéro","Issue details")}>
        {selected&&<div className="relative grid gap-7 p-7 sm:grid-cols-2 sm:p-10" style={theme(selected)}>
          <button type="button" onClick={closeIssue} aria-label={t("Fermer","Close")} className="absolute right-4 top-4 z-10 rounded-full border border-bone/25 bg-ink p-2"><X size={20}/></button>
          <div className="mx-auto w-full max-w-[280px]"><Cover issue={selected} lang={lang}/></div>
          <div className="self-center"><p className="text-xs uppercase tracking-widest text-[var(--issue-accent)]">N° {selected.number} · {season(selected)}</p><h2 className="mt-4 font-display text-3xl leading-tight">{title(selected)}</h2>{(fr?selected.summary:selected.summaryEn)&&<p className="mt-4 text-sm text-bone/70">{fr?selected.summary:selected.summaryEn}</p>}
            {selected.purchaseUrl&&<a href={selected.purchaseUrl} target="_blank" rel="noopener noreferrer" className="apollo-cta mt-6">{t("Trouver le numéro","Find the issue")} <ArrowUpRight size={16}/></a>}
            {selected.coverReference&&<a href={selected.coverReference} target="_blank" rel="noopener noreferrer" className="mt-5 block text-xs text-bone/60 underline underline-offset-4">{t("Crédits et couverture","Cover and credits")}</a>}
            <p className="mt-5 text-sm text-bone/70">{t("Cherchez le n°","Look for issue ")}{selected.number}{t(" dans les archives numériques selon les éditions disponibles."," in the digital archives, subject to availability.")}</p>
            {links(digital)}
          </div>
        </div>}
      </dialog>
    </div>
  );
}
