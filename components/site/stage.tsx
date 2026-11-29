"use client";

import { useState } from "react";
import { projects, site, type Counts, type Locale } from "@/lib/content";
import { IconHash } from "./icons";

type Line = { name: string; text: string; hue: number; time: string };
type Status = "online" | "busy" | "cafe";

const channels = [
  { id: "rules", name: "règlement", group: "Informations" },
  { id: "news", name: "annonces", group: "Informations", unread: 2 },
  { id: "general", name: "général", group: "Communauté" },
  { id: "help", name: "entraide", group: "Communauté" },
  { id: "events", name: "événements", group: "Communauté", unread: 1 },
  { id: "logs", name: "logs-modération", group: "Staff", locked: true },
];

const groups = ["Informations", "Communauté", "Staff"];

function clock(locale: Locale) {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    timeZone: "Europe/Paris",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

const seed = (locale: Locale): Record<string, Line[]> =>
  locale === "fr"
    ? {
        rules: [{ name: "Faeshyn", text: "Le règlement tient sur un écran. On l'accepte en arrivant.", hue: 28, time: "09:12" }],
        news: [{ name: "Faeshyn", text: "Concours à 21h. Le détail est dans #événements.", hue: 28, time: "18:40" }],
        general: [
          { name: "Tom", text: "Salut tout le monde, quelqu'un pour un vocal ce soir ?", hue: 32, time: "20:02" },
          { name: "Inès", text: "Grave ! Je suis dispo à partir de 21h.", hue: 12, time: "20:04" },
        ],
        help: [{ name: "Sam", text: "Comment je récupère le rôle Membre ?", hue: 46, time: "19:18" }],
        events: [{ name: "Faeshyn", text: "Vocal ouvert. On se retrouve à 21h.", hue: 28, time: "20:30" }],
        logs: [{ name: "ModLog", text: "Timeout 10 min · spam de liens · #général", hue: 8, time: "20:06" }],
      }
    : {
        rules: [{ name: "Faeshyn", text: "The rules fit on one screen. People accept them on arrival.", hue: 28, time: "09:12" }],
        news: [{ name: "Faeshyn", text: "Contest at 9pm. Details are in #événements.", hue: 28, time: "18:40" }],
        general: [
          { name: "Tom", text: "Hey everyone, anyone up for a voice chat tonight?", hue: 32, time: "20:02" },
          { name: "Inès", text: "Yes — I'm free from 9pm.", hue: 12, time: "20:04" },
        ],
        help: [{ name: "Sam", text: "How do I get the Member role?", hue: 46, time: "19:18" }],
        events: [{ name: "Faeshyn", text: "Voice channel is open. See you at 9pm.", hue: 28, time: "20:30" }],
        logs: [{ name: "ModLog", text: "10 min timeout · link spam · #général", hue: 8, time: "20:06" }],
      };

const topics: Record<Locale, Record<string, string>> = {
  fr: {
    rules: "Le règlement, court et lu.",
    news: "Ce qui se passe ce soir.",
    general: "Discussions libres, dans la bonne humeur.",
    help: "Une question, une réponse.",
    events: "Concours, vocaux, rendez-vous.",
    logs: "Ce que le staff trace.",
  },
  en: {
    rules: "Short rules, actually read.",
    news: "What is happening tonight.",
    general: "Open talk, in good spirits.",
    help: "One question, one answer.",
    events: "Contests, voice, meetups.",
    logs: "What staff keeps on record.",
  },
};

export function DiscordStage({
  locale,
  status,
}: {
  locale: Locale;
  counts: Record<string, Counts>;
  status: Status;
}) {
  const [server, setServer] = useState(0);
  const [channel, setChannel] = useState("general");
  const [log, setLog] = useState(() => seed(locale));
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(true);
  const [unread, setUnread] = useState<Record<string, number>>({ news: 2, events: 1 });
  const active = projects[server] ?? projects[0];
  const current = channels.find((item) => item.id === channel) ?? channels[2];
  const lines = log[channel] ?? [];
  const topic = topics[locale][current.id];
  const statusLabel = locale === "fr"
    ? { online: "En ligne", busy: "En mission", cafe: "En pause café" }[status]
    : { online: "Online", busy: "On a job", cafe: "Coffee break" }[status];
  const dot = status === "busy" ? "bg-[#c45c3e]" : status === "cafe" ? "bg-[#e7d3b0]" : "bg-[#c6a15b]";

  function openChannel(id: string) {
    setChannel(id);
    setUnread((currentUnread) => ({ ...currentUnread, [id]: 0 }));
  }

  function send() {
    const text = draft.trim();
    if (!text) return;
    setLog((currentLog) => ({
      ...currentLog,
      [channel]: [...(currentLog[channel] ?? []), { name: locale === "fr" ? "Vous" : "You", text, hue: 28, time: clock(locale) }],
    }));
    setDraft("");
    setTyping(false);
  }

  return (
    <div className="w-full min-w-0 flex-1">
      <div className="flex h-[560px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#16110d] shadow-[0_30px_80px_-36px_rgba(80,40,12,.85)]">
        <div className="hidden w-[68px] shrink-0 flex-col items-center gap-2 bg-[#0c0907] py-3 sm:flex">
          {projects.slice(0, 4).map((project, index) => (
            <button
              key={project.code}
              type="button"
              onClick={() => setServer(index)}
              aria-label={project.name}
              className={`size-11 overflow-hidden transition-all ${index === server ? "rounded-2xl ring-2 ring-[#c4a574]" : "rounded-full hover:rounded-2xl"}`}
            >
              <img src={project.logo} alt="" className="size-full object-cover" />
            </button>
          ))}
          <span className="my-1 h-0.5 w-8 rounded bg-white/10" />
          <a href={site.discord} aria-label="Discord" className="grid size-11 place-items-center rounded-full text-[#c6a15b] transition-all hover:rounded-2xl hover:bg-white/5">
            <PlusIcon />
          </a>
        </div>
        <div className="hidden w-52 shrink-0 flex-col bg-[#16110d] sm:flex">
          <div className="flex h-12 items-center justify-between border-b border-white/10 px-4 text-sm font-semibold">
            <span className="truncate">{active.name}</span>
            <ChevronIcon />
          </div>
          <nav className="flex-1 overflow-hidden px-2 py-2">
            {groups.map((group) => (
              <div key={group} className="mb-1.5">
                <p className="mb-1 flex items-center gap-1 px-1 text-[11px] font-semibold tracking-wide text-[#8d7b6c] uppercase">
                  <ChevronIcon className="size-3" /> {group}
                </p>
                <ul>
                  {channels.filter((item) => item.group === group).map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => openChannel(item.id)}
                        className={`group flex w-full items-center gap-1.5 rounded px-2 py-1 text-left text-sm ${item.id === channel ? "bg-white/10 text-[#f4ece4]" : "text-[#b6a496] hover:bg-white/5 hover:text-[#f4ece4]"}`}
                      >
                        {item.locked ? <LockIcon /> : <IconHash className="size-4 shrink-0 opacity-70" />}
                        <span className="truncate">{item.name}</span>
                        {unread[item.id] ? (
                          <span className="ml-auto rounded-full bg-[#c45c3e] px-1.5 text-[10px] font-bold text-white">{unread[item.id]}</span>
                        ) : null}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mb-1 flex items-center gap-1 px-1 text-[11px] font-semibold tracking-wide text-[#8d7b6c] uppercase">
              <ChevronIcon className="size-3" /> Vocal
            </p>
            <div className="mb-1 px-2 py-1.5 text-sm text-[#b6a496]">
              <p className="flex items-center gap-1.5"><VolumeIcon /> Salon détente</p>
              <p className="mt-1 flex items-center gap-2 py-0.5 pl-6 text-xs text-[#e6d6c6]">
                <span className="relative grid size-6 place-items-center rounded-full bg-[#c45c3e] text-[10px] font-semibold text-white">
                  N<span className="absolute inset-0 animate-pulse rounded-full ring-2 ring-[#c6a15b]" />
                </span>
                Nina
              </p>
              <p className="mt-1 flex items-center gap-2 py-0.5 pl-6 text-xs text-[#e6d6c6]">
                <span className="grid size-6 place-items-center rounded-full bg-[#c6a15b] text-[10px] font-semibold text-[#1a120c]">S</span>
                Sam
              </p>
            </div>
            <p className="flex items-center gap-1.5 px-2 py-1.5 text-sm text-[#8d7b6c]"><VolumeIcon /> Réunion staff</p>
          </nav>
          <div className="flex items-center gap-2 border-t border-white/10 bg-black/25 px-2 py-2">
            <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-[#c4a574] text-xs font-semibold text-[#1a120c]">
              V
              <span className={`absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-[#120e0b] ${dot}`} />
            </span>
            <span className="min-w-0 flex-1 text-xs">
              <span className="block font-semibold">{locale === "fr" ? "Vous" : "You"}</span>
              <span className="block truncate text-[#8d7b6c]">{statusLabel}</span>
            </span>
            <MicIcon />
            <HeadphonesIcon />
            <GearIcon />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col bg-[#120e0b]">
          <div className="flex h-12 items-center gap-2 border-b border-white/10 px-4">
            <IconHash className="size-4 text-[#8d7b6c]" />
            <h3 className="text-sm font-semibold">{current.name}</h3>
            <span className="hidden truncate text-xs text-[#8d7b6c] sm:block">{topic}</span>
          </div>
          <div className="flex gap-1.5 overflow-x-auto border-b border-white/10 px-3 py-2 sm:hidden">
            {channels.map((item) => (
              <button key={item.id} type="button" onClick={() => openChannel(item.id)} className={`shrink-0 rounded-full px-3 py-1 text-xs ${item.id === channel ? "bg-[#c4a574] text-[#1a120c]" : "bg-[#16110d] text-[#b6a496]"}`}>
                {item.name}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="mb-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#1a120c] text-[#c4a574]"><IconHash className="size-6" /></span>
              <p className="mt-3 font-serif text-2xl">{locale === "fr" ? "Bienvenue dans" : "Welcome to"} #{current.name}</p>
              <p className="text-sm text-[#8d7b6c]">{topic}</p>
            </div>
            <ul className="flex flex-col gap-4">
              {lines.slice(-4).map((line, index) => (
                <li key={`${line.name}-${line.time}-${index}`} className="msg-in flex gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-[#1a120c]" style={{ background: `hsl(${line.hue} 42% 52%)` }}>{line.name.slice(0, 1)}</span>
                  <div className="min-w-0">
                    <p className="text-sm">
                      <b>{line.name}</b>
                      <span className="ml-2 text-[11px] font-normal text-[#8d7b6c]">{locale === "fr" ? "Aujourd'hui à" : "Today at"} {line.time}</span>
                    </p>
                    <p className="text-sm leading-snug text-[#e6d6c6]">{line.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            {typing && channel === "general" ? (
              <p className="mt-4 flex items-center gap-2 pl-12 text-xs text-[#8d7b6c]">
                <span className="flex gap-1" aria-hidden>
                  <i className="typing-dot size-1 rounded-full bg-[#c4a574]" />
                  <i className="typing-dot size-1 rounded-full bg-[#c4a574]" />
                  <i className="typing-dot size-1 rounded-full bg-[#c4a574]" />
                </span>
                {locale === "fr" ? "Léa est en train d'écrire…" : "Léa is typing…"}
              </p>
            ) : null}
          </div>
          <form className="px-4 pb-4" onSubmit={(event) => { event.preventDefault(); send(); }}>
            <div className="flex items-center gap-3 rounded-lg bg-[#1a120c] px-3">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={locale === "fr" ? `Envoyer un message dans #${current.name}` : `Message #${current.name}`}
                className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#8d7b6c]"
              />
              <button type="submit" disabled={!draft.trim()} className="text-[#c4a574] transition-colors disabled:opacity-40" aria-label={locale === "fr" ? "Envoyer" : "Send"}>
                <SendIcon />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function ChevronIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} text-[#8d7b6c]`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
function PlusIcon() {
  return <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M12 5v14M5 12h14" /></svg>;
}
function LockIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
}
function VolumeIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M4 10v4h4l5 4V6L8 10H4zM16 9a4 4 0 0 1 0 6" /></svg>;
}
function MicIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 text-[#8d7b6c]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4" /></svg>;
}
function HeadphonesIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 text-[#8d7b6c]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M4 13a8 8 0 0 1 16 0v6a2 2 0 0 1-2 2h-2v-7h4M4 14h4v7H6a2 2 0 0 1-2-2v-5z" /></svg>;
}
function GearIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 text-[#8d7b6c]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></svg>;
}
function SendIcon() {
  return <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}
