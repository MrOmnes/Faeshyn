import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowUpRight, IconInstagram, IconLink, IconMail, IconUsers } from "@/components/site/icons";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Liens",
  description: "Tous les liens de Faeshyn : devis, Instagram, Arvenis, Le Café Français.",
};

const rows = [
  {
    href: "/#contact",
    title: "Demander un devis",
    small: "Réponse en une semaine maximum",
    brand: "linear-gradient(90deg,#f4ece4,#a67c52)",
    ink: "#1a120c",
    icon: <IconMail className="size-5" />,
  },
  {
    href: "/",
    title: "Mon site",
    small: "mvriuus.fr",
    brand: "linear-gradient(90deg,#e7d3b0,#c4a574 50%,#8b5a2b)",
    ink: "#1a120c",
    image: "/img/icon-192.png",
  },
  {
    href: site.instagram,
    title: "Instagram",
    small: site.instagramHandle,
    brand: "linear-gradient(90deg,#f9ce34,#ee2a7b 45%,#6228d7)",
    ink: "#fff",
    icon: <IconInstagram className="size-5" />,
    external: true,
  },
  {
    href: site.discord,
    title: "Arvenis",
    small: "Mon collectif de bots Discord",
    brand: "linear-gradient(90deg,#af7dff,#5865f2)",
    ink: "#fff",
    image: "/img/projets/arvenis-logo.webp",
    external: true,
  },
  {
    href: "https://discord.gg/france",
    title: "Le Café Français",
    small: "Le serveur que je gère",
    brand: "linear-gradient(90deg,#2a5bd7,#ef4135)",
    ink: "#fff",
    image: "/img/projets/cafe-logo.webp",
    external: true,
  },
  {
    href: "/staff",
    title: "Rejoindre l'équipe",
    small: "Modération, animation, support",
    brand: "#c4a574",
    ink: "#1a120c",
    icon: <IconUsers className="size-5" />,
  },
  {
    href: site.guns,
    title: "Guns.lol",
    small: "guns.lol/an",
    brand: "#eadccb",
    ink: "#1a120c",
    icon: <IconLink className="size-5" />,
    external: true,
  },
  {
    href: `mailto:${site.email}`,
    title: "E-mail",
    small: site.email,
    brand: "#eadccb",
    ink: "#1a120c",
    icon: <IconMail className="size-5" />,
  },
];

export default function LinksPage() {
  return (
    <main id="main" className="relative min-h-screen overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="aurora absolute inset-0 opacity-80"><span /><span /><span /></div>
        <div className="gridlines absolute inset-0" />
      </div>
      <div className="relative mx-auto flex w-full max-w-[460px] flex-col items-center">
        <span className="grid size-24 place-items-center overflow-hidden rounded-full ring-2 ring-white/15">
          <img src="/img/profile.jpg" alt="Photo de Faeshyn" className="size-full object-cover" />
        </span>
        <h1 className="mt-5 font-display text-5xl font-bold tracking-tight">Faeshyn</h1>
        <p className="mt-2 text-center text-[#b6a496]">
          Community Manager Discord
          <br />
          CEO d&apos;Arvenis · Gérant du Café Français
        </p>
        <nav className="mt-8 flex w-full flex-col gap-3" aria-label="Mes liens">
          {rows.map((row, index) => (
            <a
              key={row.title}
              href={row.href}
              target={row.external ? "_blank" : undefined}
              rel={row.external ? "noreferrer" : undefined}
              data-reveal
              className="link-row flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3"
              style={{ ["--brand" as string]: row.brand, ["--d" as string]: index * 50 }}
            >
              <span
                className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl"
                style={{ background: row.brand, color: row.ink }}
              >
                {row.image ? <img src={row.image} alt="" className="size-full object-cover" /> : row.icon}
              </span>
              <span className="min-w-0 flex-1">
                <b className="block">{row.title}</b>
                <small className="text-[#b6a496]">{row.small}</small>
              </span>
              <IconArrowUpRight className="row-arrow size-4 text-[#8d7b6c]" />
            </a>
          ))}
        </nav>
        <p className="mt-8 text-xs text-[#8d7b6c]">
          © {new Date().getFullYear()} <Link href="/" className="hover:text-white">mvriuus.fr</Link>
        </p>
      </div>
    </main>
  );
}
