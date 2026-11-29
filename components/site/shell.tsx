"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { copy, homePath, loaderTips, site, type Locale } from "@/lib/content";
import {
  IconArrowUp,
  IconDiscord,
  IconInstagram,
  IconLink,
} from "./icons";
import { StatusDot } from "./ui";

function parisPresence(): "online" | "idle" | "offline" {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "12");
  if (hour >= 8 && hour < 19) return "online";
  if (hour >= 1 && hour < 8) return "offline";
  return "idle";
}

export function usePresence(locale: Locale) {
  const t = copy(locale);
  const [state, setState] = useState<"online" | "idle" | "offline">("online");
  useEffect(() => {
    const update = () => setState(parisPresence());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  const label = state === "online" ? t.online : state === "idle" ? t.idle : t.offline;
  return { state, label };
}

function Brand({ locale }: { locale: Locale }) {
  return (
    <a href={homePath(locale)} className="brand flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
      <span className="relative grid size-8 place-items-center overflow-hidden rounded-xl bg-[#1c1510]">
        <img src="/img/profile-sm.jpg" alt="" className="size-full object-cover" />
      </span>
      {site.name}
    </a>
  );
}

export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = copy(locale);
  const home = homePath(locale);
  const { state, label } = usePresence(locale);
  const [open, setOpen] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [tip, setTip] = useState(loaderTips[locale][0]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("show-loader")) {
      root.classList.add("is-ready");
      return;
    }
    const tips = loaderTips[locale];
    setTip(tips[Math.floor(Math.random() * tips.length)]);
    const leave = window.setTimeout(() => {
      setLeaving(true);
      root.classList.add("is-ready");
      sessionStorage.setItem("mv-intro", "1");
    }, 1650);
    const done = window.setTimeout(() => {
      root.classList.remove("show-loader");
    }, 2580);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(done);
    };
  }, [locale]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const contactTop = contact?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      setShowFab(window.scrollY > 640 && contactTop > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = t.nav.map((item, index) => ({ ...item, href: `${home}${item.href}`, index }));

  return (
    <>
      <div className={`loader-screen ${leaving ? "is-leave" : ""}`}>
          <p className="flex whitespace-nowrap font-display text-[clamp(2.8rem,11vw,7.2rem)] leading-none font-extrabold tracking-[-0.05em]">
            {"FAESHYN".split("").map((letter, i) => (
              <span key={letter + i} className="inline-block overflow-hidden pb-[0.08em]">
                <span
                  className="inline-block"
                  style={{ animation: `rise .8s cubic-bezier(.22,1,.36,1) ${i * 0.06}s both` }}
                >
                  {letter}
                </span>
              </span>
            ))}
          </p>
          <div className="w-[min(360px,70vw)]">
            <div className="mb-3 flex justify-between text-[11px] tracking-[0.16em] text-[#b6a496] uppercase">
              <span>{t.loaderKnow}</span>
              <span>Faeshyn</span>
            </div>
            <div className="h-px overflow-hidden bg-white/15">
              <span className="block h-full origin-left bg-[linear-gradient(110deg,#e7d3b0,#c4a574,#8b5a2b)]" style={{ animation: "fillbar 1.4s cubic-bezier(.65,0,.35,1) both" }} />
            </div>
            <p className="mt-4 text-sm text-[#b6a496]">{tip}</p>
          </div>
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        {t.skip}
      </a>

      <header className="site-nav fixed inset-x-0 top-0 z-40">
        <div className="nav-shell">
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-12">
          <Brand locale={locale} />
          <nav className="hidden items-center gap-1 lg:flex">
            {t.nav.map((item) => (
              <a key={item.href} href={`${home}${item.href}`} className="rounded-full px-3.5 py-2 text-sm text-[#b6a496] transition-colors hover:bg-white/5 hover:text-[#f4ece4]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={t.otherHref}
              className="hidden rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#b6a496] hover:text-white sm:inline-flex"
            >
              {t.otherLocale}
            </a>
            <a
              href={`${home}#contact`}
              className="hidden h-10 items-center rounded-full bg-[#f4ece4] px-4 text-sm font-semibold text-[#1a120c] sm:inline-flex"
            >
              {t.workTogether}
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-white/10 lg:hidden"
              aria-expanded={open}
              aria-label="Menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="flex w-4 flex-col gap-1">
                <span className={`h-px bg-white transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`h-px bg-white transition ${open ? "opacity-0" : ""}`} />
                <span className={`h-px bg-white transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-30 flex flex-col bg-[#0c0907] px-6 pt-24 pb-10 lg:hidden">
          <nav className="flex flex-col gap-2">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-white/8 py-3 font-display text-3xl font-semibold tracking-tight"
              >
                <span>{item.label}</span>
                <span className="font-sans text-sm text-[#8d7b6c]">{String(item.index + 1).padStart(2, "0")}</span>
              </a>
            ))}
          </nav>
          <a
            href={`${home}#contact`}
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-[#f4ece4] px-5 text-sm font-semibold text-[#1a120c]"
          >
            {t.workTogether}
          </a>
          <p className="mt-auto flex items-center gap-2 pb-6 text-sm text-[#b6a496]">
            <StatusDot state={state} label={label} />
            {t.available}
          </p>
        </div>
      ) : null}

      <div className={open ? "pointer-events-none" : ""}>{children}</div>

      <footer className="site-footer relative overflow-hidden border-t border-white/8">
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-[clamp(16px,4vw,40px)] py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Brand locale={locale} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#b6a496]">{t.footerBio}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-[#b6a496]">
              <StatusDot state={state} label={label} />
              {label}
            </p>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#8d7b6c] uppercase">{t.navigation}</p>
            <ul className="space-y-2 text-sm text-[#b6a496]">
              {t.nav.map((item) => (
                <li key={item.href}>
                  <a className="hover:text-white" href={`${home}${item.href}`}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link className="hover:text-white" href="/conseils">
                  {t.tipsEyebrow}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#8d7b6c] uppercase">{t.social}</p>
            <ul className="space-y-2 text-sm text-[#b6a496]">
              <li>
                <a className="inline-flex items-center gap-2 hover:text-white" href={site.instagram}>
                  <IconInstagram className="size-4" /> Instagram
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-2 hover:text-white" href={site.discord}>
                  <IconDiscord className="size-4" /> Discord
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-2 hover:text-white" href={site.guns}>
                  <IconLink className="size-4" /> Guns.lol
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="/liens">
                  {t.allLinks}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#8d7b6c] uppercase">{t.contact}</p>
            <ul className="space-y-2 text-sm text-[#b6a496]">
              <li>
                <a className="hover:text-white" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="/staff">
                  {t.join}
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-1 hover:text-white" href="#top">
                  {t.backTop} <IconArrowUp className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-word font-display px-2 text-[clamp(2.7rem,12.4vw,10rem)] leading-[0.78] font-extrabold tracking-[-0.07em]">
          {"FAESHYN".split("").map((letter, index) => (
            <span key={letter + index} style={{ ["--d" as string]: index * 70 }}>
              {letter}
            </span>
          ))}
        </p>
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-3 px-[clamp(16px,4vw,40px)] py-6 text-xs text-[#8d7b6c]">
          <p>© {new Date().getFullYear()} {site.name}. {t.rights}</p>
          <p className="flex flex-wrap gap-x-3">
            <a className="hover:text-white" href="/mentions-legales">{t.legal}</a>
            <a className="hover:text-white" href="/cgu">{t.terms}</a>
            <span>{t.crafted}</span>
          </p>
        </div>
      </footer>

      {showFab ? (
        <a
          href={`${home}#contact`}
          className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center rounded-full bg-[#f4ece4] px-5 text-sm font-semibold text-[#1a120c] shadow-[0_12px_40px_-12px_rgba(166,100,48,.55)] sm:hidden"
        >
          {t.quoteCta}
        </a>
      ) : null}
    </>
  );
}
