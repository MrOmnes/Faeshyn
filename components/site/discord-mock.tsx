"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bell,
  ChevronDown,
  CirclePlus,
  Hash,
  Headphones,
  Lock,
  Mic,
  Pin,
  Search,
  SendHorizontal,
  Settings,
  ShieldCheck,
  Users,
  Volume2,
} from "lucide-react";
import { cn } from "cn";

type PersonId = "faeshyn" | "lea" | "tom" | "nina" | "sam" | "automod" | "vous";

const people: Record<PersonId, { name: string; color: string; badge?: string; avatar: string }> = {
  faeshyn: { name: "Faeshyn", color: "text-accent", badge: "ADMIN", avatar: "bg-accent text-accent-foreground" },
  lea: { name: "Léa", color: "text-chart-3", badge: "MODO", avatar: "bg-chart-3 text-background" },
  tom: { name: "Tom", color: "text-card-foreground", avatar: "bg-chart-4 text-background" },
  nina: { name: "Nina", color: "text-chart-5", avatar: "bg-chart-5 text-background" },
  sam: { name: "Sam", color: "text-card-foreground", avatar: "bg-muted text-card-foreground" },
  automod: { name: "AutoMod", color: "text-primary", badge: "BOT", avatar: "bg-primary text-primary-foreground" },
  vous: { name: "Vous", color: "text-card-foreground", avatar: "bg-secondary text-card-foreground" },
};

const channels = [
  { id: "regles", name: "règlement", category: "Informations", topic: "Les règles qui gardent ce serveur sain.", readOnly: true },
  { id: "annonces", name: "annonces", category: "Informations", topic: "Nouveautés et événements du serveur.", readOnly: true },
  { id: "general", name: "général", category: "Communauté", topic: "Discussions libres, dans la bonne humeur.", readOnly: false },
  { id: "entraide", name: "entraide", category: "Communauté", topic: "Posez vos questions, la communauté répond.", readOnly: false },
  { id: "evenements", name: "événements", category: "Communauté", topic: "Soirées, tournois et animations.", readOnly: false },
  { id: "logs", name: "logs-modération", category: "Staff", topic: "Journal automatique des actions de modération.", readOnly: false },
];

const categories = ["Informations", "Communauté", "Staff"];
const voice = [
  { name: "Salon détente", users: ["nina", "sam"] as PersonId[] },
  { name: "Réunion staff", users: [] as PersonId[] },
];

type Line = { id: string; author: PersonId; time: string; text: string; system?: boolean };

const seeds: Record<string, Line[]> = {
  regles: [
    { id: "r1", author: "faeshyn", time: "09:00", text: "1. Respect de tous les membres, sans exception." },
    { id: "r2", author: "faeshyn", time: "09:00", text: "2. Pas de spam, pas de pub sans autorisation du staff." },
    { id: "r3", author: "faeshyn", time: "09:01", text: "3. Contenus adaptés à chaque salon. En cas de doute, demandez à un modo." },
    { id: "r4", author: "faeshyn", time: "09:01", text: "Réagissez avec ✅ pour accéder au reste du serveur." },
  ],
  annonces: [{ id: "a1", author: "faeshyn", time: "10:12", text: "Le nouveau système de niveaux est en ligne : chaque message compte !" }],
  general: [
    { id: "g1", author: "tom", time: "14:02", text: "Salut tout le monde, quelqu'un pour une partie ce soir ?" },
    { id: "g2", author: "nina", time: "14:03", text: "Grave ! Je suis dispo à partir de 21h." },
  ],
  entraide: [
    { id: "e1", author: "sam", time: "13:40", text: "Comment je fais pour obtenir le rôle Créateur ?" },
    { id: "e2", author: "lea", time: "13:41", text: "Il suffit de passer par #rôles et de cliquer sur le bouton dédié." },
  ],
  evenements: [{ id: "v1", author: "faeshyn", time: "11:30", text: "Tournoi communautaire samedi 20h. Inscriptions ouvertes !" }],
  logs: [{ id: "l1", author: "automod", time: "12:15", text: "Lien suspect supprimé dans #général (utilisateur averti).", system: true }],
};

const scripts: Record<string, { author: PersonId; text: string; system?: boolean }[]> = {
  annonces: [
    { author: "faeshyn", text: "Soirée quiz vendredi 21h dans le salon vocal. Lots à gagner !" },
    { author: "faeshyn", text: "Merci à tous : nous venons de passer les 10 000 membres." },
  ],
  general: [
    { author: "sam", text: "Je suis chaud aussi, on monte une équipe ?" },
    { author: "lea", text: "Pensez à créer un fil dans #événements pour vous organiser." },
    { author: "tom", text: "Bonne idée, je m'en occupe !" },
    { author: "nina", text: "Le nouveau salon détente est trop bien d'ailleurs." },
    { author: "faeshyn", text: "Merci ! On l'a pensé à partir de vos retours du sondage." },
    { author: "sam", text: "Ce serveur est vraiment le plus chill que je connaisse." },
  ],
  entraide: [
    { author: "tom", text: "Mon bot de musique ne répond plus, une idée ?" },
    { author: "faeshyn", text: "Vérifie qu'il a bien la permission Se connecter dans le vocal." },
    { author: "tom", text: "C'était ça, merci beaucoup !" },
    { author: "nina", text: "Est-ce qu'on peut proposer des idées de salons ?" },
    { author: "lea", text: "Oui, via la commande /suggestion. Le staff vote chaque semaine." },
  ],
  evenements: [
    { author: "nina", text: "Inscrite ! Il y a un thème pour le tournoi ?" },
    { author: "faeshyn", text: "Équipes de 3, tirées au sort pour mélanger la communauté." },
    { author: "tom", text: "Trop cool, ça va permettre de rencontrer du monde." },
  ],
  logs: [
    { author: "automod", text: "Spam détecté : 6 messages identiques bloqués.", system: true },
    { author: "lea", text: "Avertissement envoyé à l'utilisateur, dossier clos." },
    { author: "automod", text: "Nouveau membre vérifié : captcha validé.", system: true },
    { author: "automod", text: "Raid bloqué : 14 comptes récents mis en quarantaine.", system: true },
  ],
};

const replies = [
  "Merci pour ton message ! Un membre du staff te répond très vite.",
  "Bienvenue parmi nous ! Pense à faire un tour dans #règlement.",
  "Bonne question, je t'épingle la réponse dans #entraide.",
  "Top, ce genre d'échange fait vivre le serveur !",
];

function Avatar({ who, size = "md" }: { who: PersonId; size?: "md" | "sm" }) {
  const person = people[who];
  return (
    <span aria-hidden className={cn("flex shrink-0 items-center justify-center rounded-full font-semibold", person.avatar, size === "md" ? "size-9 text-xs" : "size-6 text-[10px]")}>
      {who === "automod" ? <ShieldCheck className="size-4" /> : person.name.slice(0, 1)}
    </span>
  );
}

export function DiscordMockup() {
  const [channel, setChannel] = useState("general");
  const [feed, setFeed] = useState<Record<string, Line[]>>(seeds);
  const [typing, setTyping] = useState<PersonId | null>(null);
  const [unread, setUnread] = useState<Record<string, number>>({ annonces: 1, evenements: 2 });
  const [draft, setDraft] = useState("");
  const cursor = useRef<Record<string, number>>({});
  const sequence = useRef(0);
  const replyIndex = useRef(0);
  const replyTimer = useRef<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const current = channels.find((item) => item.id === channel)!;
  const lines = feed[channel] ?? [];

  function push(id: string, author: PersonId, text: string, system?: boolean) {
    const line: Line = {
      id: `m${sequence.current++}`,
      author,
      text,
      time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
      system,
    };
    setFeed((currentFeed) => ({ ...currentFeed, [id]: [...(currentFeed[id] ?? []), line].slice(-30) }));
  }

  function open(id: string) {
    setChannel(id);
    setUnread((currentUnread) => ({ ...currentUnread, [id]: 0 }));
  }

  useEffect(() => {
    const script = scripts[channel];
    if (!script?.length) return;
    let wait: number;
    let type: number;
    const step = () => {
      const index = cursor.current[channel] ?? 0;
      const next = script[index % script.length];
      cursor.current[channel] = index + 1;
      wait = window.setTimeout(() => {
        if (!next.system) setTyping(next.author);
        type = window.setTimeout(() => {
          setTyping(null);
          push(channel, next.author, next.text, next.system);
          step();
        }, next.system ? 300 : 1200 + 22 * next.text.length);
      }, 1600 + 1800 * Math.random());
    };
    step();
    return () => {
      window.clearTimeout(wait);
      window.clearTimeout(type);
      setTyping(null);
    };
  }, [channel]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const others = channels.filter((item) => item.id !== channel && item.id !== "regles");
      const pick = others[Math.floor(Math.random() * others.length)];
      setUnread((currentUnread) => ({ ...currentUnread, [pick.id]: Math.min((currentUnread[pick.id] ?? 0) + 1, 9) }));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [channel]);

  useEffect(() => () => {
    if (replyTimer.current) window.clearTimeout(replyTimer.current);
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [lines.length, typing, channel]);

  return (
    <div className="flex h-[560px] w-full overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/10" role="region" aria-label="Démonstration interactive d'un serveur Discord">
      <div className="hidden w-[68px] shrink-0 flex-col items-center gap-2 bg-background py-3 sm:flex" aria-hidden>
        <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground">Nx</span>
        <span className="h-0.5 w-8 rounded bg-border" />
        {[
          { label: "Gs", color: "bg-chart-3" },
          { label: "Ar", color: "bg-chart-5" },
          { label: "Dv", color: "bg-chart-4" },
        ].map((server) => (
          <span key={server.label} className={cn("flex size-11 items-center justify-center rounded-full text-xs font-semibold text-background transition-all hover:rounded-2xl", server.color)}>
            {server.label}
          </span>
        ))}
        <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-chart-3 transition-all hover:rounded-2xl">
          <CirclePlus className="size-5" />
        </span>
      </div>
      <div className="hidden w-52 shrink-0 flex-col bg-card sm:flex">
        <div className="flex h-12 items-center justify-between border-b border-border px-4 text-sm font-semibold text-card-foreground">
          Nexus Community
          <ChevronDown className="size-4" aria-hidden />
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-3" aria-label="Salons du serveur">
          {categories.map((category) => (
            <div key={category} className="mb-3">
              <p className="mb-1 flex items-center gap-1 px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                <ChevronDown className="size-3" aria-hidden />
                {category}
              </p>
              <ul>
                {channels.filter((item) => item.category === category).map((item) => {
                  const count = unread[item.id] ?? 0;
                  const active = item.id === channel;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => open(item.id)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex w-full items-center gap-1.5 rounded px-2 py-1.5 text-left text-sm transition-colors",
                          active ? "bg-secondary text-card-foreground" : count > 0 ? "font-semibold text-card-foreground hover:bg-secondary/60" : "text-muted-foreground hover:bg-secondary/60 hover:text-card-foreground",
                        )}
                      >
                        {item.category === "Staff" ? <Lock className="size-4 shrink-0 opacity-70" aria-hidden /> : <Hash className="size-4 shrink-0 opacity-70" aria-hidden />}
                        <span className="truncate">{item.name}</span>
                        {count > 0 && !active ? (
                          <span className="ml-auto rounded-full bg-destructive px-1.5 text-[10px] font-bold text-white">
                            {count}
                            <span className="sr-only"> messages non lus</span>
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div>
            <p className="mb-1 flex items-center gap-1 px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              <ChevronDown className="size-3" aria-hidden />
              Vocal
            </p>
            {voice.map((room) => (
              <div key={room.name} className="mb-1">
                <p className="flex items-center gap-1.5 rounded px-2 py-1.5 text-sm text-muted-foreground">
                  <Volume2 className="size-4 opacity-70" aria-hidden />
                  {room.name}
                </p>
                {room.users.map((user) => (
                  <p key={user} className="flex items-center gap-2 py-0.5 pl-8 text-xs text-muted-foreground">
                    <span className="relative">
                      <Avatar who={user} size="sm" />
                      <span className="absolute inset-0 animate-pulse rounded-full ring-2 ring-chart-3" />
                    </span>
                    {people[user].name}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </nav>
        <div className="flex items-center gap-2 border-t border-border bg-background/60 px-2 py-2">
          <span className="relative">
            <Avatar who="vous" size="sm" />
            <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-background bg-chart-3" />
          </span>
          <span className="flex-1 text-xs">
            <span className="block font-semibold text-card-foreground">Vous</span>
            <span className="block text-muted-foreground">En ligne</span>
          </span>
          <Mic className="size-4 text-muted-foreground" aria-hidden />
          <Headphones className="size-4 text-muted-foreground" aria-hidden />
          <Settings className="size-4 text-muted-foreground" aria-hidden />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col bg-secondary/40">
        <div className="flex h-12 items-center gap-2 border-b border-border px-4">
          <Hash className="size-5 text-muted-foreground" aria-hidden />
          <h3 className="text-sm font-semibold text-card-foreground">{current.name}</h3>
          <span className="hidden truncate border-l border-border pl-3 text-xs text-muted-foreground lg:block">{current.topic}</span>
          <div className="ml-auto flex items-center gap-3 text-muted-foreground" aria-hidden>
            <Bell className="size-4" />
            <Pin className="size-4" />
            <Users className="size-4" />
            <Search className="size-4" />
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto border-b border-border px-3 py-2 sm:hidden">
          {channels.map((item) => (
            <button key={item.id} type="button" onClick={() => open(item.id)} className={cn("shrink-0 rounded-full px-3 py-1 text-xs", item.id === channel ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground")}>
              #{item.name}
            </button>
          ))}
        </div>
        <div ref={scroller} className="flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
          <div className="mb-4">
            <span className="mb-2 flex size-12 items-center justify-center rounded-full bg-muted">
              <Hash className="size-6 text-card-foreground" aria-hidden />
            </span>
            <p className="text-lg font-semibold text-card-foreground">Bienvenue dans #{current.name} !</p>
            <p className="text-xs text-muted-foreground">{current.topic}</p>
          </div>
          <ul className="flex flex-col">
            {lines.map((line, index) => {
              const grouped = index > 0 && lines[index - 1].author === line.author && !line.system;
              const person = people[line.author];
              return (
                <li key={line.id} className={cn("-mx-2 flex gap-3 rounded px-2 py-0.5 duration-300 animate-in fade-in slide-in-from-bottom-1 hover:bg-background/30", !grouped && "mt-3", line.system && "border-l-2 border-primary bg-primary/5")}>
                  {grouped ? <span className="w-9 shrink-0" /> : <Avatar who={line.author} />}
                  <div className="min-w-0">
                    {grouped ? null : (
                      <p className="flex items-center gap-2">
                        <span className={cn("text-sm font-medium", person.color)}>{person.name}</span>
                        {person.badge ? <span className={cn("rounded px-1 text-[9px] font-bold", person.badge === "BOT" ? "bg-primary text-primary-foreground" : "bg-background/60 text-muted-foreground")}>{person.badge}</span> : null}
                        <span className="text-[10px] text-muted-foreground">Aujourd&apos;hui à {line.time}</span>
                      </p>
                    )}
                    <p className={cn("text-sm leading-relaxed", line.system ? "text-muted-foreground" : "text-foreground")}>{line.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <form
          className="px-4 pb-2"
          onSubmit={(event) => {
            event.preventDefault();
            const text = draft.trim();
            if (!text || current.readOnly) return;
            setDraft("");
            if (/https?:\/\/|discord\.gg|www\./i.test(text)) {
              push(channel, "automod", "Message bloqué par AutoMod : les liens ne sont pas autorisés dans ce salon.", true);
              return;
            }
            push(channel, "vous", text);
            if (replyTimer.current) window.clearTimeout(replyTimer.current);
            replyTimer.current = window.setTimeout(() => {
              push(channel, "faeshyn", replies[replyIndex.current++ % replies.length]);
            }, 1800);
          }}
        >
          <div className="flex items-center gap-3 rounded-lg bg-muted/60 px-3">
            <CirclePlus className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={current.readOnly}
              maxLength={200}
              placeholder={current.readOnly ? "Vous n'avez pas la permission d'écrire ici." : `Envoyer un message dans #${current.name}`}
              aria-label={`Envoyer un message dans ${current.name}`}
              className="h-11 min-w-0 flex-1 bg-transparent text-sm text-card-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
            />
            <button type="submit" disabled={current.readOnly || !draft.trim()} className="text-muted-foreground transition-colors hover:text-primary disabled:opacity-40" aria-label="Envoyer">
              <SendHorizontal className="size-5" />
            </button>
          </div>
          <p className="flex h-5 items-center gap-1.5 text-[11px] text-muted-foreground">
            {typing ? (
              <>
                <span className="flex gap-0.5" aria-hidden>
                  <span className="size-1 animate-bounce rounded-full bg-card-foreground [animation-delay:-0.3s]" />
                  <span className="size-1 animate-bounce rounded-full bg-card-foreground [animation-delay:-0.15s]" />
                  <span className="size-1 animate-bounce rounded-full bg-card-foreground" />
                </span>
                <span>
                  <strong className="text-card-foreground">{people[typing].name}</strong> est en train d&apos;écrire...
                </span>
              </>
            ) : null}
          </p>
        </form>
      </div>
    </div>
  );
}
