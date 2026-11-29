"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Asterisk,
  Calendar,
  Check,
  Copy,
  Flame,
  Gamepad2,
  Hash,
  Heart,
  Mail,
  Menu,
  MessageSquare,
  MousePointerClick,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { cn } from "cn";
import { DiscordMockup } from "./discord-mock";
import { InteractiveBackground, Magnetic, Reveal, SectionHeading, TiltCard } from "./fx";

const profile = {
  name: "Faeshyn",
  handle: "faeshyn",
  email: "contact@faeshyn.fr",
  since: "2017",
};

const nav = [
  { id: "presentation", label: "Présentation" },
  { id: "services", label: "Services" },
  { id: "quiz", label: "Diagnostic" },
  { id: "serveurs", label: "Serveurs" },
  { id: "avis", label: "Avis" },
  { id: "contact", label: "Contact" },
];

function Header() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((item) => {
      const node = document.getElementById(item.id);
      if (node) observer.observe(node);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);
  return (
    <header className={cn("sticky top-0 z-50 w-full transition-all duration-300", scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : "bg-transparent")}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
        <a href="#top" className="flex items-center gap-2.5 font-medium text-card-foreground">
          <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground transition-all hover:rounded-lg">{profile.name.slice(0, 1)}</span>
          <span>
            {profile.name}
            <span className="text-muted-foreground">.mod</span>
          </span>
        </a>
        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={cn("rounded-full px-3.5 py-2 text-sm transition-all", active === item.id ? "bg-primary/15 text-card-foreground shadow-[inset_0_0_0_1px_rgba(88,101,242,0.45)]" : "text-muted-foreground hover:bg-white/5 hover:text-card-foreground")}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="btn btn-primary btn-sm hidden md:inline-flex">Travaillons ensemble</a>
        <button type="button" className="text-card-foreground md:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open ? (
        <nav aria-label="Navigation mobile" className="border-t border-border bg-background md:hidden">
          <ul className="flex flex-col px-6 py-4">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={() => setOpen(false)} className="block py-3 text-muted-foreground hover:text-card-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
const curves = {
  messages: { label: "Messages / jour", unit: "", values: [1200, 1450, 1900, 2350, 2300, 3100, 3800, 4150, 4900, 5600, 6150, 7400] },
  actifs: { label: "Membres actifs", unit: "", values: [640, 720, 860, 990, 1100, 1320, 1480, 1610, 1890, 2140, 2380, 2760] },
  retention: { label: "Rétention à 30 j", unit: " %", values: [31, 34, 38, 41, 44, 49, 52, 55, 58, 61, 64, 68] },
};

function Chart() {
  const [key, setKey] = useState<keyof typeof curves>("messages");
  const [hover, setHover] = useState<number | null>(null);
  const series = curves[key];
  const max = Math.max(...series.values);
  const index = hover ?? series.values.length - 1;
  const delta = Math.round(((series.values[index] - series.values[0]) / series.values[0]) * 100);
  return (
    <div className="rounded-xl border border-border bg-card/60 p-6 backdrop-blur-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Serveur accompagné · {months[index]}</p>
          <p className="mt-1 font-serif text-4xl text-card-foreground">
            {series.values[index].toLocaleString("fr-FR")}
            {series.unit}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-chart-3">
            <TrendingUp className="size-4" aria-hidden />+{delta} % depuis le début de la mission
          </p>
        </div>
        <div role="tablist" aria-label="Choisir une statistique" className="flex gap-1 rounded-lg bg-background/60 p-1">
          {(Object.keys(curves) as (keyof typeof curves)[]).map((id) => (
            <button key={id} role="tab" type="button" aria-selected={key === id} onClick={() => setKey(id)} className={cn("rounded-md px-3 py-1.5 text-xs font-medium transition-colors", key === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-card-foreground")}>
              {curves[id].label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 flex h-48 items-end gap-1.5 md:gap-3" onPointerLeave={() => setHover(null)}>
        {series.values.map((value, bar) => (
          <button key={months[bar]} type="button" onPointerEnter={() => setHover(bar)} onFocus={() => setHover(bar)} aria-label={`${months[bar]} : ${value.toLocaleString("fr-FR")}${series.unit}`} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
            <span className={cn("w-full rounded-t-md transition-all duration-500 ease-out", bar === index ? "bg-gradient-to-t from-primary to-accent shadow-[0_0_24px_rgba(88,101,242,0.5)]" : "bg-secondary group-hover:bg-muted")} style={{ height: `${(value / max) * 100}%` }} />
            <span className={cn("text-[10px] transition-colors", bar === index ? "text-card-foreground" : "text-muted-foreground")}>{months[bar]}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Survolez les barres : moyenne observée sur mes serveurs accompagnés pendant 12 mois.</p>
    </div>
  );
}

const stats = [
  { value: 8, suffix: " ans", label: "d'expérience sur Discord" },
  { value: 120, suffix: "k+", label: "membres encadrés" },
  { value: 14, suffix: "", label: "serveurs administrés" },
  { value: 98, suffix: " %", label: "de clients satisfaits" },
];

function Count({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - began) / 1400, 1);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);
  return (
    <span>
      {shown}
      {suffix}
    </span>
  );
}

function StatButton({ stat, visible }: { stat: (typeof stats)[number]; visible: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [replay, setReplay] = useState(0);
  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={(event) => {
        const node = ref.current;
        if (!node) return;
        const box = node.getBoundingClientRect();
        node.style.setProperty("--mx", `${event.clientX - box.left}px`);
        node.style.setProperty("--my", `${event.clientY - box.top}px`);
      }}
      onClick={() => setReplay((value) => value + 1)}
      className="group relative overflow-hidden rounded-lg border border-border bg-card/50 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 active:scale-95"
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(180px circle at var(--mx) var(--my), rgba(88,101,242,0.25), transparent 70%)" }} />
      <span className="relative block font-serif text-3xl text-card-foreground">
        <Count key={replay} value={stat.value} suffix={stat.suffix} start={visible} />
      </span>
      <span className="relative mt-1 block text-xs text-muted-foreground">{stat.label}</span>
      <span className="relative mt-3 block h-1 overflow-hidden rounded-full bg-secondary">
        <span key={replay} className="stat-bar block h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: visible ? `${Math.min(stat.value, 100)}%` : "0%" }} />
      </span>
    </button>
  );
}

const roles = [
  { label: "Modération", color: "bg-chart-3" },
  { label: "Administration", color: "bg-accent" },
  { label: "Bots & automatisation", color: "bg-primary" },
  { label: "Animation", color: "bg-chart-5" },
  { label: "Formation de staff", color: "bg-chart-4" },
];
const statuses = [
  { id: "online", label: "En ligne", color: "bg-chart-3" },
  { id: "busy", label: "En mission", color: "bg-destructive" },
  { id: "idle", label: "En pause café", color: "bg-chart-4" },
];

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState("online");
  const current = statuses.find((item) => item.id === status)!;
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="presentation" className="w-full max-w-7xl scroll-mt-20 px-6 py-24 lg:px-12">
      <div className="flex flex-col gap-14 lg:flex-row lg:items-center">
        <div className="animate-float w-full max-w-sm self-center lg:self-auto">
          <TiltCard max={10} className="rounded-xl">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl">
              <div className="profile-banner h-24 bg-gradient-to-r from-primary via-chart-5/80 to-accent/70" />
              <div className="px-5 pb-5">
                <div className="relative -mt-12 mb-3 size-24">
                  {status === "online" ? <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-chart-3/20" /> : null}
                  <img src="/img/profile.jpg" alt={`Portrait de ${profile.name}`} width={96} height={96} className="relative size-24 rounded-full border-[6px] border-card object-cover transition-transform duration-500 hover:rotate-6 hover:scale-105" />
                  <span className={cn("absolute right-1 bottom-1 size-5 rounded-full border-4 border-card transition-colors", current.color)} />
                </div>
                <p className="text-xl font-semibold text-card-foreground">{profile.name}</p>
                <p className="text-sm text-muted-foreground">{profile.handle}</p>
                <div className="mt-4 flex gap-1.5" role="group" aria-label="Changer de statut">
                  {statuses.map((item) => (
                    <button key={item.id} type="button" onClick={() => setStatus(item.id)} aria-pressed={status === item.id} className={cn("flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors", status === item.id ? "border-accent/40 bg-secondary text-card-foreground" : "border-border text-muted-foreground hover:text-card-foreground")}>
                      <span className={cn("size-2 rounded-full", item.color)} />
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="mt-4 rounded-lg bg-background/60 p-3">
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">À propos de moi</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">Je construis des communautés où l&apos;on a envie de revenir. Calme en crise, obsédé par les détails.</p>
                  <p className="mt-3 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Membre Discord depuis</p>
                  <p className="mt-1 text-sm text-foreground">{profile.since}</p>
                  <p className="mt-3 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Rôles</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {roles.map((role) => (
                      <li key={role.label} className="flex cursor-default items-center gap-1.5 rounded bg-secondary px-2 py-1 text-[11px] text-card-foreground transition-transform hover:-translate-y-0.5 hover:bg-muted">
                        <span className={cn("size-2.5 rounded-full", role.color)} />
                        {role.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
        <div className="flex flex-1 flex-col gap-8" ref={ref}>
          <SectionHeading kicker="Présentation" title="Derrière chaque serveur qui vit, il y a une méthode." />
          <div className="flex flex-col gap-4 text-lg leading-relaxed font-light text-muted-foreground">
            <p>Depuis plus de huit ans, j&apos;accompagne des créateurs, des studios de jeux et des marques dans la création et la gestion de leurs communautés Discord. Mon rôle : transformer un serveur bruyant en un espace organisé, accueillant et engageant.</p>
            <p>Je combine la rigueur d&apos;un administrateur technique (permissions, bots, automatisations, sécurité anti-raid) avec la sensibilité d&apos;un animateur : comprendre ce qui fait revenir les membres, et construire des rituels qui durent.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <StatButton key={stat.label} stat={stat} visible={visible} />
            ))}
          </div>
          <p className="-mt-4 text-xs text-muted-foreground">Cliquez sur une statistique pour la rejouer.</p>
        </div>
      </div>
      <div className="mt-16">
        <Chart />
      </div>
    </section>
  );
}

const ribbonA = ["Modération", "Administration", "Communauté", "Réseaux sociaux", "Sécurité anti-raid", "Bots sur mesure", "Événements", "Onboarding"];
const ribbonB = ["Rôles & permissions", "Formation du staff", "Analytics", "Communautés saines", "Tickets & support", "Rituels", "Croissance durable", "Gestion de crise"];

function Ribbon({ words, speed, reverse, variant }: { words: string[]; speed: number; reverse?: boolean; variant: "primary" | "accent" }) {
  const track = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  useEffect(() => {
    const node = track.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let offset = 0;
    let last = performance.now();
    let scrollY = window.scrollY;
    let boost = 0;
    let direction = 1;
    let frame = 0;
    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      const deltaY = window.scrollY - scrollY;
      scrollY = window.scrollY;
      if (deltaY !== 0) direction = deltaY > 0 ? 1 : -1;
      boost += (Math.min(40 * Math.abs(deltaY), 900) - boost) * 0.08;
      const pace = hovering.current ? 0.15 * speed : speed;
      offset -= (reverse ? -1 : 1) * direction * (pace + boost) * delta;
      const half = node.scrollWidth / 2;
      if (half > 0) {
        if (offset <= -half) offset += half;
        if (offset > 0) offset -= half;
      }
      node.style.transform = `translate3d(${offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [speed, reverse]);
  const loop = [...words, ...words];
  return (
    <div
      onPointerEnter={() => {
        hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      className={cn("w-[110%] -ml-[5%] overflow-hidden border-y py-4", variant === "primary" ? "-rotate-2 border-primary/40 bg-primary text-primary-foreground" : "rotate-1 border-accent/40 bg-card/90 text-card-foreground backdrop-blur")}
    >
      <div ref={track} className="flex w-max items-center will-change-transform">
        {loop.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center" aria-hidden={index >= words.length}>
            <span className={cn("cursor-default px-6 font-serif text-3xl italic transition-all duration-300 hover:scale-110 md:text-5xl", variant === "primary" ? "hover:text-accent" : "hover:text-primary")}>{word}</span>
            <Asterisk className={cn("size-6 shrink-0 md:size-8", variant === "primary" ? "text-accent" : "text-primary")} aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

const offers = [
  {
    id: "moderation",
    tab: "Modération",
    icon: ShieldCheck,
    title: "Modération professionnelle",
    description: "Une modération juste et cohérente : humaine quand il le faut, automatisée quand c'est possible. Vos membres se sentent en sécurité, votre staff sait toujours quoi faire.",
    points: [
      ["Règlement & charte", "Des règles claires, acceptées à l'arrivée, et une charte interne pour le staff."],
      ["Équipe formée", "Recrutement, formation et planning de roulement des modérateurs."],
      ["AutoMod & anti-raid", "Filtres, vérification des comptes et blocage automatique des spams."],
      ["Sanctions graduées", "Avertissement, timeout, ban : chaque cas est tracé et justifié."],
    ],
    result: ["-72 %", "de signalements en moyenne après 3 mois"],
    caption: "Exemple : l'AutoMod bloque un lien frauduleux et le log de modération trace la sanction.",
  },
  {
    id: "admin",
    tab: "Administration",
    icon: Settings2,
    title: "Administration technique",
    description: "Une architecture de serveur pensée pour durer : permissions maîtrisées, bots fiables, salons utiles. Un serveur propre est un serveur où l'on reste.",
    points: [
      ["Architecture des salons", "Catégories logiques et parcours clair du nouveau membre jusqu'au fidèle."],
      ["Rôles & permissions", "Audit complet selon le principe du moindre privilège."],
      ["Bots configurés", "Tickets, niveaux, logs, rôles réactions : sans doublons ni conflits."],
      ["Sécurité", "2FA du staff, sauvegardes de la structure et plan de crise."],
    ],
    result: ["0", "raid réussi sur les serveurs sécurisés"],
    caption: "Exemple : cliquez sur un rôle pour voir comment ses permissions sont découpées.",
  },
  {
    id: "community",
    tab: "Développement communautaire",
    icon: Users,
    title: "Développement communautaire",
    description: "Un rendez-vous fixe, des salons qui ont une raison d'exister, et une raison de revenir le lendemain. J'anime la communauté pour qu'elle grandisse sans se vider.",
    points: [
      ["Événements récurrents", "Tournois, soirées, concours : un calendrier qui rythme la communauté."],
      ["Niveaux & récompenses", "Rôles exclusifs et accès spéciaux pour valoriser les plus actifs."],
      ["Onboarding", "Accueil personnalisé pour transformer un visiteur en membre actif."],
      ["Fidélisation", "Rituels, suggestions des membres et suivi de ce qui les fait rester."],
    ],
    result: ["x3", "de membres actifs chaque semaine"],
    caption: "Exemple : une annonce d'événement interactive. Réagissez ou inscrivez-vous !",
  },
  {
    id: "social",
    tab: "Réseaux sociaux",
    icon: Share2,
    title: "Gestion des réseaux sociaux",
    description: "Les annonces du serveur et celles d'Instagram racontent la même soirée. Je planifie, rédige et relais pour que Discord et les réseaux parlent d'une seule voix.",
    points: [
      ["Calendrier éditorial", "Quoi publier, sur quel réseau, et à quelle heure."],
      ["Rédaction", "Posts, légendes et annonces écrits pour chaque plateforme."],
      ["Même voix partout", "Discord, Instagram et le site portent le même message."],
      ["Relais", "Ce qui vit sur le serveur est repris dehors, et l'inverse."],
    ],
    result: ["1 voix", "du salon Discord jusqu'aux réseaux"],
    caption: "Exemple : la même annonce, adaptée à chaque réseau.",
  },
] as const;

function ModerationExample() {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-destructive/80 text-xs font-bold text-white">SB</span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-card-foreground">
            spam_bot42 <span className="ml-1 text-[11px] font-normal text-muted-foreground">Aujourd&apos;hui à 21:04</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground line-through blur-[3px] select-none">Nitro gratuit ici !! discord-gift.xyz/free</p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-md bg-primary/10 px-3 py-2 text-xs text-card-foreground">
        <ShieldCheck className="size-4 text-primary" aria-hidden />
        AutoMod a bloqué un message dans #général : lien suspect détecté.
      </div>
      <div className="flex gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">ML</span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-medium text-card-foreground">
            ModLog <span className="rounded bg-primary px-1 py-px text-[9px] leading-none font-semibold text-primary-foreground uppercase">Bot</span>
          </p>
          <div className="mt-2 rounded-md border-l-4 border-destructive bg-background/60 p-3 text-xs">
            <p className="font-semibold text-card-foreground">Sanction · Timeout 24h</p>
            <dl className="mt-2 grid grid-cols-2 gap-2 text-muted-foreground">
              <div>
                <dt className="font-semibold text-card-foreground">Membre</dt>
                <dd>spam_bot42</dd>
              </div>
              <div>
                <dt className="font-semibold text-card-foreground">Raison</dt>
                <dd>Phishing</dd>
              </div>
            </dl>
            <button type="button" onClick={() => setDone((value) => !value)} className={cn("mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all", done ? "bg-chart-3/20 text-chart-3" : "bg-destructive text-white hover:scale-105")}>
              {done ? <Check className="size-3.5" aria-hidden /> : null}
              {done ? "Sanction validée par Faeshyn" : "Valider la sanction"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const roleMatrix = [
  { name: "Administrateur", color: "#d4b383", perms: [true, true, true, true, true] },
  { name: "Modérateur", color: "#22c55e", perms: [true, true, true, false, false] },
  { name: "Membre vérifié", color: "#5865f2", perms: [true, false, false, false, false] },
  { name: "Nouveau", color: "#94a3b8", perms: [false, false, false, false, false] },
];
const permLabels = ["Envoyer des liens", "Gérer les messages", "Exclure temporairement", "Gérer les rôles", "Gérer le serveur"];

function AdminExample() {
  const [index, setIndex] = useState(1);
  const role = roleMatrix[index];
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <ul className="flex flex-row flex-wrap gap-1.5 sm:w-44 sm:flex-col" aria-label="Rôles">
        {roleMatrix.map((item, itemIndex) => (
          <li key={item.name}>
            <button type="button" onClick={() => setIndex(itemIndex)} aria-pressed={itemIndex === index} className={cn("flex w-full items-center gap-2 rounded-full px-3 py-1.5 text-left text-xs transition-all", itemIndex === index ? "bg-secondary text-card-foreground" : "text-muted-foreground hover:bg-secondary/50")}>
              <span className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              {item.name}
            </button>
          </li>
        ))}
      </ul>
      <div key={role.name} className="flex-1 rounded-lg bg-background/60 p-3 duration-300 animate-in fade-in">
        <p className="mb-2 text-xs font-semibold" style={{ color: role.color }}>@{role.name}</p>
        <ul className="flex flex-col gap-1.5">
          {permLabels.map((label, permIndex) => (
            <li key={label} className="flex items-center justify-between text-xs text-muted-foreground">
              {label}
              <span className={cn("flex h-4 w-7 items-center rounded-full p-0.5 transition-colors", role.perms[permIndex] ? "justify-end bg-chart-3" : "justify-start bg-muted")}>
                <span className="flex size-3 items-center justify-center rounded-full bg-white">{role.perms[permIndex] ? <Check className="size-2 text-chart-3" aria-hidden /> : <X className="size-2 text-muted" aria-hidden />}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CommunityExample() {
  const [reactions, setReactions] = useState([
    { label: "Trophée", Icon: Trophy, count: 48, mine: false },
    { label: "Flamme", Icon: Flame, count: 31, mine: false },
    { label: "Manette", Icon: Gamepad2, count: 22, mine: false },
  ]);
  const [joined, setJoined] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">F</span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-accent">
            Faeshyn <span className="ml-1 text-[11px] font-normal text-muted-foreground">#annonces</span>
          </p>
          <div className="mt-2 rounded-md border-l-4 border-primary bg-background/60 p-3">
            <p className="text-sm font-semibold text-card-foreground">Tournoi du vendredi · 21h</p>
            <p className="mt-1 text-xs text-muted-foreground">64 places, récompenses pour le top 3 et rôle exclusif « Champion » pour le gagnant.</p>
            <button type="button" onClick={() => setJoined((value) => !value)} className={cn("mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-all", joined ? "bg-chart-3/20 text-chart-3" : "bg-primary text-primary-foreground hover:scale-105")}>
              {joined ? "Inscrit · 58 / 64" : "Je participe · 57 / 64"}
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {reactions.map((reaction, index) => (
              <button
                key={reaction.label}
                type="button"
                aria-pressed={reaction.mine}
                onClick={() => setReactions((current) => current.map((item, itemIndex) => (itemIndex === index ? { ...item, mine: !item.mine, count: item.count + (item.mine ? -1 : 1) } : item)))}
                className={cn("flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs transition-all active:scale-90", reaction.mine ? "border-primary bg-primary/20 text-card-foreground" : "border-border bg-background/40 text-muted-foreground hover:border-muted-foreground")}
              >
                <reaction.Icon className="size-3.5 text-accent" aria-label={reaction.label} />
                {reaction.count}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-md bg-accent/10 px-3 py-2 text-xs text-card-foreground">
        <Sparkles className="size-4 text-accent" aria-hidden />
        Bravo @Maya, tu passes niveau 12 et débloques le salon #vip-lounge !
      </div>
    </div>
  );
}

const socialPosts = [
  { id: "discord", label: "Discord", place: "#annonces", text: "Ce soir, 21h : tournoi dans #événements. 64 places, rôle Champion pour le gagnant." },
  { id: "instagram", label: "Instagram", place: "Publication", text: "Ce soir à 21h, on se retrouve pour le tournoi. Lien du serveur en bio." },
  { id: "tiktok", label: "TikTok", place: "Vidéo", text: "Tournoi ce soir, 21h. Le gagnant repart avec le rôle Champion." },
];

function SocialExample() {
  const [index, setIndex] = useState(0);
  const [scheduled, setScheduled] = useState(false);
  const post = socialPosts[index];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Réseaux">
        {socialPosts.map((item, itemIndex) => (
          <button key={item.id} type="button" role="tab" aria-selected={itemIndex === index} onClick={() => setIndex(itemIndex)} className={cn("rounded-full px-3 py-1 text-xs font-medium transition-colors", itemIndex === index ? "bg-primary text-primary-foreground" : "bg-background/60 text-muted-foreground hover:text-card-foreground")}>
            {item.label}
          </button>
        ))}
      </div>
      <div key={post.id} className="rounded-md border-l-4 border-accent bg-background/60 p-3 duration-300 animate-in fade-in">
        <p className="text-[11px] font-medium text-accent">{post.place}</p>
        <p className="mt-1 text-sm text-card-foreground">{post.text}</p>
        <button type="button" onClick={() => setScheduled((value) => !value)} className={cn("mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-all", scheduled ? "bg-chart-3/20 text-chart-3" : "bg-primary text-primary-foreground hover:scale-105")}>
          {scheduled ? "Programmé · aujourd'hui 18h" : "Programmer pour 18h"}
        </button>
      </div>
      <div className="flex items-center gap-2 rounded-md bg-accent/10 px-3 py-2 text-xs text-card-foreground">
        <Share2 className="size-4 text-accent" aria-hidden />
        Même soirée, trois formulations. Le calendrier part à 18h sur les trois réseaux.
      </div>
    </div>
  );
}

function Services() {
  const [tab, setTab] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const offer = offers[tab];
  const channel = offer.id === "moderation" ? "logs-modération" : offer.id === "admin" ? "paramètres-rôles" : offer.id === "community" ? "annonces" : "calendrier";

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const button = list.querySelectorAll<HTMLButtonElement>('[role="tab"]')[tab];
      if (!button) return;
      setIndicator({ x: button.offsetLeft, y: button.offsetTop, w: button.offsetWidth, h: button.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [tab]);

  return (
    <section id="services" className="w-full scroll-mt-20 border-y border-border bg-card/30 py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-12">
        <div className="flex flex-col items-start gap-8">
          <SectionHeading kicker="Services" title="Ce que je propose" description="Quatre expertises complémentaires, illustrées par des exemples concrets tirés de Discord et des réseaux." />
          <div ref={listRef} role="tablist" aria-label="Expertises" className="relative flex w-full flex-wrap gap-1.5 rounded-3xl border border-border bg-background/60 p-1.5 backdrop-blur sm:w-fit sm:rounded-full">
            <span aria-hidden className="absolute top-0 left-0 rounded-full bg-primary shadow-[0_8px_24px_-8px_rgba(88,101,242,0.9)] transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]" style={{ width: indicator.w, height: indicator.h, transform: `translate(${indicator.x}px, ${indicator.y}px)`, opacity: indicator.w ? 1 : 0 }} />
            {offers.map((item, index) => {
              const TabIcon = item.icon;
              const selected = index === tab;
              return (
                <button key={item.id} role="tab" type="button" aria-selected={selected} aria-controls={`panel-${item.id}`} onClick={() => setTab(index)} className={cn("relative z-10 flex items-center justify-center gap-2 rounded-full px-3 py-2.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm", selected ? "text-primary-foreground" : "text-muted-foreground hover:text-card-foreground")}>
                  <TabIcon className="size-4 shrink-0" aria-hidden />
                  {item.tab}
                </button>
              );
            })}
          </div>
        </div>
        <div id={`panel-${offer.id}`} role="tabpanel" className="grid gap-6 duration-500 animate-in fade-in slide-in-from-bottom-3 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 md:p-8">
            <div>
              <h3 className="font-serif text-3xl text-card-foreground md:text-4xl">{offer.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{offer.description}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {offer.points.map((point, index) => (
                <li key={point[0]} className="group rounded-2xl border border-border bg-background/50 p-4 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 hover:-translate-y-1 hover:border-primary/40 hover:bg-secondary/60" style={{ animationDelay: `${80 * index}ms`, animationFillMode: "both" }}>
                  <p className="flex items-center gap-2 text-sm font-medium text-card-foreground">
                    <span className="flex size-6 items-center justify-center rounded-full bg-chart-3/15 text-chart-3 transition-transform group-hover:scale-110">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    {point[0]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{point[1]}</p>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-4 rounded-2xl bg-accent/5 p-4">
              <span className="font-serif text-4xl text-accent">{offer.result[0]}</span>
              <span className="text-sm text-muted-foreground">{offer.result[1]}</span>
            </div>
          </div>
          <figure className="flex flex-col overflow-hidden rounded-3xl border border-border bg-[#0e1422] shadow-2xl shadow-primary/10">
            <div className="flex items-center gap-2 border-b border-border px-5 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-destructive/70" />
                <span className="size-2.5 rounded-full bg-chart-4/70" />
                <span className="size-2.5 rounded-full bg-chart-3/70" />
              </span>
              <span className="ml-2 flex items-center gap-1 text-sm font-medium text-card-foreground">
                <Hash className="size-4 text-muted-foreground" aria-hidden />
                {channel}
              </span>
              <span className="ml-auto rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] text-primary uppercase">Exemple interactif</span>
            </div>
            <div className="flex-1 p-5">
              {offer.id === "moderation" ? <ModerationExample /> : offer.id === "admin" ? <AdminExample /> : offer.id === "community" ? <CommunityExample /> : <SocialExample />}
            </div>
            <figcaption className="border-t border-border px-5 py-3 text-xs text-muted-foreground">{offer.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const quizCats = {
  moderation: { label: "Modération", icon: ShieldCheck, color: "#22c55e" },
  admin: { label: "Administration", icon: Settings2, color: "#5865f2" },
  engagement: { label: "Engagement", icon: Sparkles, color: "#d4b383" },
};
const questions: { q: string; cat: keyof typeof quizCats; options: string[]; tip: string }[] = [
  { q: "Votre serveur a-t-il un règlement clair ?", cat: "moderation", options: ["Aucun règlement", "Quelques règles éparses", "Un règlement épinglé", "Règlement accepté obligatoirement à l'arrivée"], tip: "Rédiger un règlement court et le rendre obligatoire via l'écran d'adhésion Discord." },
  { q: "Combien de modérateurs actifs avez-vous ?", cat: "moderation", options: ["Aucun", "1 ou 2, souvent débordés", "Une équipe sans organisation", "Une équipe formée avec un roulement"], tip: "Recruter et former une équipe de modération avec un planning de présence." },
  { q: "Utilisez-vous l'AutoMod ou des filtres anti-spam ?", cat: "moderation", options: ["Rien du tout", "Un filtre de mots basique", "AutoMod configuré", "AutoMod + anti-raid + vérification des comptes"], tip: "Configurer AutoMod, un bot anti-raid et un niveau de vérification adapté." },
  { q: "Comment gérez-vous les signalements ?", cat: "moderation", options: ["On n'en reçoit pas", "En messages privés, au hasard", "Dans un salon dédié", "Système de tickets avec suivi"], tip: "Mettre en place un système de tickets pour suivre chaque signalement." },
  { q: "Comment sont appliquées les sanctions ?", cat: "moderation", options: ["Au feeling", "Bannissement direct", "Avertissement puis ban", "Sanctions graduées et documentées"], tip: "Définir une échelle de sanctions graduées, connue de tout le staff." },
  { q: "Comment sont organisés vos salons ?", cat: "admin", options: ["C'est le désordre", "Beaucoup de salons inutilisés", "Catégories claires", "Architecture pensée selon le parcours membre"], tip: "Restructurer les catégories et archiver les salons morts." },
  { q: "Les permissions de vos rôles sont-elles maîtrisées ?", cat: "admin", options: ["Beaucoup de gens sont admin", "Je ne sais pas vraiment", "Rôles bien définis", "Audit régulier, moindre privilège"], tip: "Auditer les rôles et retirer les permissions dangereuses inutiles." },
  { q: "Quels bots utilisez-vous ?", cat: "admin", options: ["Aucun", "Trop de bots qui se doublent", "Quelques bots utiles", "Bots configurés + logs complets"], tip: "Faire le tri dans les bots et activer des logs complets." },
  { q: "Votre staff est-il sécurisé ?", cat: "admin", options: ["Aucune mesure", "Certains ont la 2FA", "Tout le staff a la 2FA", "2FA obligatoire + sauvegardes + plan de crise"], tip: "Rendre la 2FA obligatoire pour la modération et sauvegarder la structure." },
  { q: "Comment accueillez-vous les nouveaux membres ?", cat: "admin", options: ["Rien de prévu", "Un message de bienvenue", "Salon d'accueil + choix de rôles", "Onboarding Discord complet et personnalisé"], tip: "Configurer l'onboarding Discord avec questions et rôles automatiques." },
  { q: "Quelle est l'activité quotidienne ?", cat: "engagement", options: ["Le serveur est silencieux", "Quelques messages", "Des discussions régulières", "Des conversations actives toute la journée"], tip: "Lancer des rituels quotidiens (question du jour, salons thématiques)." },
  { q: "Organisez-vous des événements ?", cat: "engagement", options: ["Jamais", "Rarement", "Une fois par mois", "Chaque semaine, avec un calendrier"], tip: "Créer un calendrier d'événements récurrents avec la fonction Événements." },
  { q: "Avez-vous un système de niveaux ou récompenses ?", cat: "engagement", options: ["Aucun", "Des niveaux sans récompense", "Niveaux + rôles", "Rôles, accès exclusifs et récompenses"], tip: "Ajouter des récompenses concrètes aux niveaux (rôles, salons exclusifs)." },
  { q: "Demandez-vous l'avis de vos membres ?", cat: "engagement", options: ["Jamais", "Parfois, de façon informelle", "Sondages ponctuels", "Sondages réguliers et suggestions suivies"], tip: "Ouvrir un salon de suggestions et faire un sondage mensuel." },
  { q: "Suivez-vous les statistiques du serveur ?", cat: "engagement", options: ["Jamais", "De temps en temps", "Suivi mensuel", "Analyse et décisions basées sur les données"], tip: "Suivre chaque mois la rétention et l'activité via Server Insights." },
];

function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const done = answers.length === questions.length && step >= questions.length;
  return (
    <section id="quiz" className="w-full max-w-7xl scroll-mt-20 px-6 py-24 lg:px-12">
      <div className="flex flex-col gap-10">
        <SectionHeading kicker="Diagnostic" title="Quelle note mérite votre serveur ?" description="15 questions, une note sur 100 et des recommandations personnalisées pour votre communauté." />
        <div className="overflow-hidden rounded-3xl border border-border bg-card/70 backdrop-blur">
          {done ? (
            <QuizResult answers={answers} onRestart={() => { setAnswers([]); setStep(0); }} />
          ) : (
            <QuizStep
              step={step}
              answers={answers}
              onChoose={(choice) => {
                setAnswers((current) => {
                  const next = [...current];
                  next[step] = choice;
                  return next;
                });
                window.setTimeout(() => setStep((value) => value + 1), 250);
              }}
              onBack={() => setStep((value) => Math.max(0, value - 1))}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function QuizStep({ step, answers, onChoose, onBack }: { step: number; answers: number[]; onChoose: (choice: number) => void; onBack: () => void }) {
  const question = questions[step];
  const cat = quizCats[question.cat];
  const Icon = cat.icon;
  return (
    <div className="flex flex-col">
      <div className="h-1.5 w-full bg-muted">
        <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(step / questions.length) * 100}%` }} />
      </div>
      <div className="flex flex-col gap-8 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ backgroundColor: `${cat.color}22`, color: cat.color }}>
            <Icon className="size-3.5" aria-hidden />
            {cat.label}
          </span>
          <span className="font-mono text-xs text-muted-foreground">{String(step + 1).padStart(2, "0")} / {questions.length}</span>
        </div>
        <div key={step} className="flex flex-col gap-6 duration-300 animate-in fade-in slide-in-from-right-4">
          <h3 className="font-serif text-2xl text-pretty text-card-foreground md:text-3xl">{question.q}</h3>
          <div className="grid gap-3 md:grid-cols-2" role="radiogroup" aria-label={question.q}>
            {question.options.map((option, index) => {
              const selected = answers[step] === index;
              return (
                <button key={option} type="button" role="radio" aria-checked={selected} onClick={() => onChoose(index)} className={cn("group flex items-center gap-4 rounded-2xl border p-4 text-left text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]", selected ? "border-primary bg-primary/15 text-card-foreground shadow-[0_10px_30px_-12px_rgba(88,101,242,0.9)]" : "border-border bg-background/50 text-foreground hover:border-primary/50 hover:bg-secondary/60")}>
                  <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-xs transition-colors", selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover:bg-primary/30 group-hover:text-card-foreground")}>{String.fromCharCode(65 + index)}</span>
                  {option}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <button type="button" onClick={onBack} disabled={step === 0} className="btn btn-ghost btn-sm inline-flex">
            <ArrowLeft className="size-4" aria-hidden />
            Précédent
          </button>
          <span className="text-xs text-muted-foreground">Cliquez sur une réponse pour continuer</span>
        </div>
      </div>
    </div>
  );
}

function QuizResult({ answers, onRestart }: { answers: number[]; onRestart: () => void }) {
  const score = Math.round((answers.reduce((sum, value) => sum + value, 0) / (3 * questions.length)) * 100);
  const verdict = score >= 80 ? { label: "Excellent", text: "Votre serveur est solide. L'enjeu est maintenant de durer et de grandir.", offer: "Gestion mensuelle" } : score >= 60 ? { label: "Solide", text: "De bonnes bases, quelques points à renforcer pour passer au niveau supérieur.", offer: "Audit" } : score >= 40 ? { label: "En construction", text: "Le potentiel est là, mais la structure manque pour retenir vos membres.", offer: "Création / Refonte" } : { label: "Fragile", text: "Votre communauté est exposée : une refonte complète est recommandée.", offer: "Création / Refonte" };
  const groups = (Object.keys(quizCats) as (keyof typeof quizCats)[]).map((cat) => {
    const indexes = questions.map((question, index) => (question.cat === cat ? index : -1)).filter((index) => index >= 0);
    const pct = Math.round((indexes.reduce((sum, index) => sum + answers[index], 0) / (3 * indexes.length)) * 100);
    return { cat, pct };
  });
  const weakest = [...groups].sort((a, b) => a.pct - b.pct)[0];
  const tips = questions.map((question, index) => ({ ...question, value: answers[index] })).filter((item) => item.value < 2).sort((a, b) => a.value - b.value).slice(0, 4);
  const circumference = 2 * Math.PI * 70;
  return (
    <div className="grid gap-8 p-6 duration-500 animate-in fade-in zoom-in-95 md:p-10 lg:grid-cols-[auto_1fr]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative size-48">
          <svg viewBox="0 0 160 160" className="size-full -rotate-90" aria-hidden>
            <circle cx="80" cy="80" r="70" fill="none" stroke="var(--muted)" strokeWidth="12" />
            <circle cx="80" cy="80" r="70" fill="none" stroke="url(#score-gradient)" strokeWidth="12" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - score / 100)} className="transition-[stroke-dashoffset] duration-1000 ease-out" />
            <defs>
              <linearGradient id="score-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5865f2" />
                <stop offset="100%" stopColor="#d4b383" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-serif text-5xl text-card-foreground">{score}</span>
            <span className="text-xs text-muted-foreground">/ 100</span>
          </div>
        </div>
        <span className="rounded-full bg-accent/15 px-4 py-1 text-sm font-medium text-accent">{verdict.label}</span>
      </div>
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="font-serif text-2xl text-card-foreground md:text-3xl">{verdict.text}</h3>
          <p className="mt-2 text-sm text-muted-foreground">Point le plus faible : {quizCats[weakest.cat].label.toLowerCase()} ({weakest.pct} %). Formule conseillée : « {verdict.offer} ».</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {groups.map(({ cat, pct }) => {
            const meta = quizCats[cat];
            const Icon = meta.icon;
            return (
              <li key={cat} className="rounded-2xl border border-border bg-background/50 p-4">
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon className="size-4" style={{ color: meta.color }} aria-hidden />
                  {meta.label}
                </p>
                <p className="mt-2 font-serif text-2xl text-card-foreground">{pct} %</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="stat-bar h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: meta.color }} />
                </div>
              </li>
            );
          })}
        </ul>
        {tips.length > 0 ? (
          <div>
            <p className="mb-3 text-sm font-medium text-card-foreground">Mes recommandations prioritaires</p>
            <ol className="flex flex-col gap-2">
              {tips.map((tip, index) => (
                <li key={tip.q} className="flex gap-3 rounded-xl bg-background/50 p-3 text-sm text-foreground">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/20 font-mono text-xs text-primary">{index + 1}</span>
                  {tip.tip}
                </li>
              ))}
            </ol>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <a href="#contact" onClick={() => sessionStorage.setItem("offre", verdict.offer)} className="btn btn-primary group inline-flex">
            Obtenir mon plan d&apos;action
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
          <button type="button" onClick={onRestart} className="btn btn-ghost inline-flex">
            <RotateCcw className="size-4" aria-hidden />
            Refaire le test
          </button>
        </div>
      </div>
    </div>
  );
}

const servers = [
  { id: "pixel", name: "Pixel Arena", initials: "PA", color: "#5865f2", category: "Gaming / E-sport", members: 42300, online: 6800, role: "Administrateur", period: "2021 - aujourd'hui", current: true, achievements: ["Refonte complète des permissions", "Tournois mensuels de 500+ joueurs", "Équipe de 18 modérateurs formée"] },
  { id: "studio", name: "Studio Lumen", initials: "SL", color: "#d4b383", category: "Studio de jeu indépendant", members: 18900, online: 2400, role: "Administrateur", period: "2022 - aujourd'hui", current: true, achievements: ["Canal de bêta-test structuré", "Système de tickets support", "Lancement Steam : +9 000 membres en une semaine"] },
  { id: "creatrice", name: "Le Salon de Maya", initials: "SM", color: "#ec4899", category: "Communauté de créatrice", members: 27500, online: 3100, role: "Modérateur", period: "2020 - 2023", current: false, achievements: ["Modération des lives Twitch", "Mise en place d'AutoMod", "Signalements divisés par 4"] },
  { id: "code", name: "Code & Café", initials: "CC", color: "#22c55e", category: "Entraide développeurs", members: 9800, online: 1200, role: "Fondateur", period: "2019 - aujourd'hui", current: true, achievements: ["Forums d'entraide par technologie", "Bot de niveaux sur mesure", "Rituels hebdo : revues de code"] },
  { id: "rp", name: "Royaume d'Eldora", initials: "RE", color: "#f59e0b", category: "Roleplay", members: 6400, online: 900, role: "Modérateur", period: "2018 - 2021", current: false, achievements: ["Charte de roleplay et arbitrage", "Gestion de conflits entre factions", "Animation d'événements narratifs"] },
  { id: "music", name: "Beat Society", initials: "BS", color: "#6366f1", category: "Musique / Producteurs", members: 14200, online: 1700, role: "Administrateur", period: "2023 - aujourd'hui", current: true, achievements: ["Salons d'écoute et feedback", "Concours de production mensuels", "Partenariats avec labels"] },
];
const serverFilters = ["Tous", "Administrateur", "Modérateur", "Fondateur"];

function Servers() {
  const [filter, setFilter] = useState("Tous");
  const [selected, setSelected] = useState(servers[0].id);
  const [hover, setHover] = useState<string | null>(null);
  const nodes = useRef(new Map<string, HTMLButtonElement>());
  const card = useRef<HTMLDivElement>(null);
  const visible = filter === "Tous" ? servers : servers.filter((server) => server.role === filter);
  const current = visible.find((server) => server.id === selected) ?? visible[0];
  const activity = Math.round((current.online / current.members) * 100);
  const tiles = [
    { icon: Users, label: "Membres", value: current.members.toLocaleString("fr-FR") },
    { icon: Wifi, label: "En ligne", value: current.online.toLocaleString("fr-FR") },
    { icon: Calendar, label: "Période", value: current.period },
    { icon: Trophy, label: "Taux d'activité", value: `${activity} %` },
  ];
  return (
    <section id="serveurs" className="w-full max-w-7xl scroll-mt-20 px-6 py-24 lg:px-12">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading kicker="Serveurs" title="Là où je modère et administre" description="Survolez la barre de serveurs comme une loupe, cliquez pour découvrir mon rôle sur chacun." />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par rôle">
            {serverFilters.map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={cn("rounded-full border px-4 py-2 text-sm transition-all hover:-translate-y-0.5", filter === item ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_-10px_rgba(88,101,242,0.9)]" : "border-border text-muted-foreground hover:border-primary/40 hover:text-card-foreground")}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          <div
            onPointerMove={(event) => {
              if (event.pointerType === "touch") return;
              nodes.current.forEach((node) => {
                const box = node.getBoundingClientRect();
                const closeness = Math.max(0, 1 - Math.abs(event.clientX - (box.left + box.width / 2)) / 170);
                const size = 56 + 48 * closeness * closeness;
                node.style.width = `${size}px`;
                node.style.height = `${size}px`;
              });
            }}
            onPointerLeave={() => {
              nodes.current.forEach((node) => {
                node.style.width = "";
                node.style.height = "";
              });
              setHover(null);
            }}
            className="flex h-[136px] max-w-full items-end gap-3 overflow-x-auto rounded-[32px] border border-border bg-card/70 px-5 pt-3 pb-5 backdrop-blur-md md:overflow-visible"
            role="listbox"
            aria-label="Serveurs"
          >
            {visible.map((server) => {
              const active = server.id === current.id;
              return (
                <div key={server.id} className="relative flex shrink-0 flex-col items-center">
                  {hover === server.id ? <span className="pointer-events-none absolute -top-11 z-20 rounded-full bg-background px-3 py-1 text-xs font-medium whitespace-nowrap text-card-foreground shadow-lg duration-150 animate-in fade-in zoom-in-90">{server.name}</span> : null}
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    aria-label={server.name}
                    ref={(node) => {
                      if (node) nodes.current.set(server.id, node);
                      else nodes.current.delete(server.id);
                    }}
                    onPointerEnter={() => setHover(server.id)}
                    onFocus={() => setHover(server.id)}
                    onBlur={() => setHover(null)}
                    onClick={() => setSelected(server.id)}
                    className={cn("flex items-center justify-center font-bold text-white transition-[width,height,border-radius,box-shadow] duration-150 ease-out", active ? "rounded-[30%]" : "rounded-full hover:rounded-[30%]")}
                    style={{ width: 56, height: 56, backgroundColor: server.color, boxShadow: active ? `0 0 0 3px var(--background), 0 0 0 5px ${server.color}, 0 12px 40px -6px ${server.color}` : undefined }}
                  >
                    <span className="text-[clamp(0.8rem,35%,1.6rem)]">{server.initials}</span>
                  </button>
                  <span className={cn("absolute -bottom-3 h-1 rounded-full bg-card-foreground transition-all", active ? "w-6" : "w-0")} />
                </div>
              );
            })}
          </div>
        </div>
        <div
          key={current.id}
          ref={card}
          onPointerMove={(event) => {
            const node = card.current;
            if (!node) return;
            const box = node.getBoundingClientRect();
            node.style.setProperty("--mx", `${event.clientX - box.left}px`);
            node.style.setProperty("--my", `${event.clientY - box.top}px`);
          }}
          className="group relative overflow-hidden rounded-3xl border bg-card duration-500 animate-in fade-in zoom-in-95"
          style={{ borderColor: `${current.color}55`, boxShadow: `0 30px 80px -40px ${current.color}` }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), ${current.color}26, transparent 60%)` }} />
          <div className="profile-banner h-28 md:h-36" style={{ backgroundImage: `linear-gradient(120deg, ${current.color}, ${current.color}55, #0b101b, ${current.color}88)` }} />
          <div className="relative flex flex-col gap-8 px-6 pb-8 md:px-10">
            <div className="-mt-12 flex flex-col gap-4 md:flex-row md:items-end">
              <span className="flex size-24 shrink-0 items-center justify-center rounded-[30%] text-3xl font-bold text-white ring-8 ring-card" style={{ backgroundColor: current.color }}>{current.initials}</span>
              <div className="flex-1">
                <h3 className="font-serif text-3xl text-card-foreground md:text-4xl">{current.name}</h3>
                <p className="text-sm text-muted-foreground">{current.category}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ backgroundColor: `${current.color}22`, color: current.color }}>{current.role}</span>
                {current.current ? (
                  <span className="flex items-center gap-1.5 rounded-full bg-chart-3/15 px-3 py-1 text-xs font-medium text-chart-3">
                    <span className="size-1.5 animate-pulse rounded-full bg-chart-3" />
                    En poste
                  </span>
                ) : null}
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
              <dl className="grid grid-cols-2 gap-3">
                {tiles.map((tile, index) => {
                  const Icon = tile.icon;
                  return (
                    <div key={tile.label} className="rounded-2xl border border-border bg-background/50 p-4 transition-transform duration-300 animate-in fade-in slide-in-from-bottom-2 hover:-translate-y-1" style={{ animationDelay: `${70 * index}ms`, animationFillMode: "both" }}>
                      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Icon className="size-3.5" style={{ color: current.color }} aria-hidden />
                        {tile.label}
                      </dt>
                      <dd className="mt-1 text-lg font-medium text-card-foreground">{tile.value}</dd>
                    </div>
                  );
                })}
              </dl>
              <div>
                <p className="mb-3 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">Réalisations</p>
                <ul className="flex flex-col gap-2">
                  {current.achievements.map((item, index) => (
                    <li key={item} className="flex items-center gap-3 rounded-xl bg-background/50 p-3 text-sm text-foreground animate-in fade-in slide-in-from-right-3" style={{ animationDelay: `${150 + 90 * index}ms`, animationFillMode: "both" }}>
                      <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: current.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const reviews = [
  { name: "Maya R.", username: "maya.live", role: "Créatrice de contenu, 27k membres", initials: "MR", color: "#ec4899", rating: 5, time: "14:02", text: "Avant, mon serveur était ingérable pendant les lives. Aujourd'hui l'équipe de modo est soudée, les règles sont claires et ma communauté se sent enfin en sécurité." },
  { name: "Julien D.", username: "julien.lumen", role: "Community lead, Studio Lumen", initials: "JD", color: "#d4b383", rating: 5, time: "14:05", text: "La refonte des permissions et des bots nous a fait gagner des heures chaque semaine. Le lancement de notre jeu s'est passé sans aucun incident sur Discord." },
  { name: "Karim B.", username: "karim_arena", role: "Organisateur e-sport, Pixel Arena", initials: "KB", color: "#5865f2", rating: 5, time: "14:09", text: "Nos tournois mensuels sont devenus le cœur du serveur. Les membres reviennent, s'investissent et recrutent leurs amis. Un vrai savoir-faire." },
  { name: "Sophie L.", username: "sophie.asso", role: "Fondatrice d'une association", initials: "SL", color: "#22c55e", rating: 4, time: "14:12", text: "Un accompagnement pédagogique : j'ai compris chaque choix et mon équipe a été formée pour être autonome. Je recommande sans hésiter." },
  { name: "Thomas V.", username: "thomas.beats", role: "Admin, Beat Society", initials: "TV", color: "#f59e0b", rating: 5, time: "14:16", text: "Réactif, calme pendant une tentative de raid et toujours de bon conseil. Le serveur n'a jamais été aussi actif." },
];
const distribution = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 7 },
  { stars: 3, pct: 1 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} aria-label={`${rating} sur 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className={cn("size-3.5", index < rating ? "fill-accent text-accent" : "text-muted")} aria-hidden />
      ))}
    </span>
  );
}

function Reviews() {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(true);
  const [paused, setPaused] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (paused) return;
    const timer = shown >= reviews.length ? window.setTimeout(() => { setShown(0); setTyping(true); }, 6000) : typing ? window.setTimeout(() => { setTyping(false); setShown((value) => value + 1); }, 1800) : window.setTimeout(() => setTyping(true), 900);
    return () => window.clearTimeout(timer);
  }, [shown, typing, paused]);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [shown, typing]);
  const next = reviews[shown];
  const posted = reviews.slice(0, shown);
  return (
    <section id="avis" className="w-full scroll-mt-20 border-y border-border bg-card/30 py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-12">
        <SectionHeading kicker="Avis" title="Ils m'ont confié leur communauté" />
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 lg:w-80 lg:shrink-0">
            <div>
              <p className="font-serif text-6xl text-card-foreground">4,9</p>
              <Stars rating={5} className="mt-2" />
              <p className="mt-2 text-sm text-muted-foreground">Basé sur 64 avis clients</p>
            </div>
            <ul className="flex flex-col gap-2">
              {distribution.map((row) => (
                <li key={row.stars} className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="w-3">{row.stars}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${row.pct}%` }} />
                  </span>
                  <span className="w-8 text-right">{row.pct} %</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
              <p className="text-xs text-muted-foreground">Dans le salon</p>
              <div className="flex -space-x-2">
                {reviews.map((review) => (
                  <span key={review.name} className="flex size-8 items-center justify-center rounded-full text-[10px] font-semibold text-white ring-2 ring-card" style={{ backgroundColor: review.color }}>{review.initials}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-border bg-[#0e1422] shadow-2xl shadow-primary/10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="flex items-center gap-2 border-b border-border px-5 py-3">
              <Hash className="size-5 text-muted-foreground" aria-hidden />
              <span className="font-medium text-card-foreground">avis-clients</span>
              <span className="hidden text-xs text-muted-foreground sm:inline">· Ce que mes clients disent de mon travail</span>
              <div className="ml-auto flex gap-1.5">
                <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Reprendre" : "Mettre en pause"} className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-card-foreground">
                  {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
                <button type="button" onClick={() => { setShown(0); setTyping(true); }} aria-label="Rejouer la conversation" className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-card-foreground">
                  <RotateCcw className="size-4" />
                </button>
              </div>
            </div>
            <div ref={scroller} className="flex h-[440px] flex-col gap-1 overflow-y-auto px-3 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" aria-live="polite">
              <p className="mx-2 mb-3 flex items-center gap-3 text-[11px] font-semibold text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                Aujourd&apos;hui
                <span className="h-px flex-1 bg-border" />
              </p>
              {posted.map((review) => (
                <article key={review.name} className="group flex gap-3 rounded-lg px-2 py-2 transition-colors duration-500 animate-in fade-in slide-in-from-bottom-3 hover:bg-white/[0.03]">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white" style={{ backgroundColor: review.color }}>{review.initials}</span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-x-2">
                      <span className="font-medium" style={{ color: review.color }}>{review.name}</span>
                      <span className="rounded bg-secondary px-1.5 py-px text-[10px] text-muted-foreground">{review.role}</span>
                      <span className="text-[11px] text-muted-foreground">Aujourd&apos;hui à {review.time}</span>
                    </p>
                    <Stars rating={review.rating} className="mt-1" />
                    <p className="mt-1 text-sm leading-relaxed text-pretty text-foreground">{review.text}</p>
                    <button type="button" onClick={() => setLiked((current) => ({ ...current, [review.name]: !current[review.name] }))} aria-pressed={!!liked[review.name]} className={cn("mt-2 flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs transition-all active:scale-90", liked[review.name] ? "border-primary bg-primary/20 text-card-foreground" : "border-border bg-background/40 text-muted-foreground hover:border-muted-foreground")}>
                      <Heart className={cn("size-3.5 text-primary", liked[review.name] && "fill-primary")} aria-hidden />
                      {12 + review.rating + (liked[review.name] ? 1 : 0)}
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="border-t border-border px-4 py-3">
              <div className="flex h-6 items-center gap-2 text-xs text-muted-foreground">
                {next && typing && !paused ? (
                  <>
                    <span className="flex size-5 items-center justify-center rounded-full text-[8px] font-semibold text-white" style={{ backgroundColor: next.color }}>{next.initials}</span>
                    <span className="flex gap-0.5" aria-hidden>
                      <span className="typing-dot size-1.5 rounded-full bg-muted-foreground" />
                      <span className="typing-dot size-1.5 rounded-full bg-muted-foreground [animation-delay:0.15s]" />
                      <span className="typing-dot size-1.5 rounded-full bg-muted-foreground [animation-delay:0.3s]" />
                    </span>
                    <span>
                      <span className="font-semibold text-card-foreground">{next.username}</span> est en train d&apos;écrire...
                    </span>
                  </>
                ) : paused ? (
                  <span>Conversation en pause</span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const needs = ["Audit", "Création / Refonte", "Gestion mensuelle", "Autre"];

function Contact() {
  const [copied, setCopied] = useState(false);
  const [need, setNeed] = useState(needs[1]);
  const [name, setName] = useState("");
  const [server, setServer] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    const sync = () => {
      const stored = sessionStorage.getItem("offre");
      if (stored && needs.includes(stored)) setNeed(stored);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const field = "h-11 w-full rounded-md border border-border bg-background/60 px-3 text-sm text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";
  function submit(event: FormEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(`[${need}] Demande pour ${server || "mon serveur Discord"}`);
    const body = encodeURIComponent(`Bonjour ${profile.name},\n\n${message}\n\n${name}\nServeur : ${server}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }
  return (
    <section id="contact" className="w-full max-w-7xl scroll-mt-20 px-6 py-24 lg:px-12">
      <div className="flex flex-col gap-12 lg:flex-row">
        <div className="flex flex-col gap-8 lg:w-96 lg:shrink-0">
          <SectionHeading kicker="Contact" title="Parlons de votre serveur" description="Décrivez votre communauté et vos objectifs, je vous réponds sous 24h." />
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(profile.handle);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              }}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/50"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <MessageSquare className="size-5" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block text-xs text-muted-foreground">Discord</span>
                <span className="block font-mono text-sm text-card-foreground">{profile.handle}</span>
              </span>
              {copied ? (
                <span className="flex items-center gap-1 text-xs text-chart-3">
                  <Check className="size-4" aria-hidden /> Copié
                </span>
              ) : (
                <Copy className="size-4 text-muted-foreground" aria-label="Copier le pseudo" />
              )}
            </button>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent/50">
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Mail className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">E-mail</span>
                <span className="block text-sm text-card-foreground">{profile.email}</span>
              </span>
            </a>
          </div>
        </div>
        <form onSubmit={submit} className="flex flex-1 flex-col gap-5 rounded-xl border border-border bg-card p-6 md:p-8">
          <fieldset>
            <legend className="mb-3 text-sm font-medium text-card-foreground">Votre besoin</legend>
            <div className="flex flex-wrap gap-2">
              {needs.map((item) => (
                <label key={item} className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-card-foreground has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:shadow-[0_8px_24px_-10px_rgba(88,101,242,0.9)]">
                  <input type="radio" name="need" value={item} checked={need === item} onChange={() => setNeed(item)} className="sr-only" />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-card-foreground">
              Votre nom
              <input required value={name} onChange={(event) => setName(event.target.value)} className={field} placeholder="Maya" />
            </label>
            <label className="flex flex-col gap-2 text-sm text-card-foreground">
              Nom du serveur
              <input value={server} onChange={(event) => setServer(event.target.value)} className={field} placeholder="Ma communauté" />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm text-card-foreground">
            Votre message
            <textarea required value={message} onChange={(event) => setMessage(event.target.value)} rows={5} maxLength={1500} className="w-full resize-none rounded-md border border-border bg-background/60 p-3 text-sm text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary" placeholder="Taille du serveur, problèmes rencontrés, objectifs..." />
            <span className="self-end text-xs text-muted-foreground">{message.length} / 1500</span>
          </label>
          <button type="submit" className="btn btn-primary inline-flex w-full">Envoyer ma demande</button>
        </form>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <div data-vitrine className="relative z-10 flex min-h-screen flex-col">
      <InteractiveBackground />
      <Header />
      <main id="top" className="flex w-full flex-1 flex-col items-center">
        <section className="relative flex w-full max-w-7xl flex-col items-center gap-14 px-6 pt-16 pb-24 lg:flex-row lg:px-12 lg:pt-20">
          <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
          <div className="flex flex-col gap-7 lg:max-w-md lg:shrink-0">
            <div className="inline-flex items-center gap-3 self-start rounded-full border border-border bg-card/50 px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-chart-3 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-chart-3" />
              </span>
              <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Disponible pour de nouvelles missions</span>
            </div>
            <h1 className="font-serif text-5xl leading-[1.1] font-medium text-balance text-card-foreground md:text-6xl">
              L&apos;art de
              <br />
              <span className="text-muted-foreground italic">faire vivre</span> Discord.
            </h1>
            <p className="text-lg leading-relaxed font-light text-muted-foreground">Je suis Faeshyn, expert en gestion de communautés Discord : modération professionnelle, administration technique et stratégies d&apos;engagement pour créer des espaces sains, actifs et durables.</p>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <a href="#contact" className="btn btn-primary group inline-flex">
                  Discutons de votre serveur
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#quiz" className="btn btn-ghost inline-flex">Tester mon serveur</a>
              </Magnetic>
            </div>
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <MousePointerClick className="size-4 text-accent" aria-hidden />
              Le serveur ci-contre est interactif : changez de salon ou écrivez un message.
            </p>
          </div>
          <div className="w-full min-w-0 flex-1">
            <TiltCard className="rounded-xl">
              <DiscordMockup />
            </TiltCard>
          </div>
        </section>
        <Reveal>
          <About />
        </Reveal>
        <section aria-label="Mes domaines d'expertise" className="relative w-full overflow-hidden py-16">
          <Ribbon words={ribbonA} speed={70} variant="primary" />
          <div className="-mt-3">
            <Ribbon words={ribbonB} speed={55} reverse variant="accent" />
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">Survolez pour ralentir, scrollez pour accélérer.</p>
        </section>
        <Reveal>
          <Services />
        </Reveal>
        <Reveal>
          <Quiz />
        </Reveal>
        <Reveal>
          <Servers />
        </Reveal>
        <Reveal>
          <Reviews />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <footer className="w-full border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row lg:px-12">
          <p>© 2026 Faeshyn · Expert en gestion de communautés Discord</p>
          <p className="text-xs">Discord est une marque de Discord Inc. Ce site n&apos;y est pas affilié.</p>
        </div>
      </footer>
    </div>
  );
}
