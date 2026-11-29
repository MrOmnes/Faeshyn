import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { MotionRoot } from "@/components/site/motion";
import "./globals.css";

const boot = `(function(){try{var root=document.documentElement;var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce){root.classList.add("reduced","is-ready");return}if(!sessionStorage.getItem("mv-intro")){root.classList.add("show-loader");return}root.classList.add("is-ready")}catch(e){document.documentElement.classList.add("is-ready")}})();`;

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://127.0.0.1:43123"),
  title: {
    default: "Faeshyn — Community Manager Discord & Réseaux sociaux",
    template: "%s — Faeshyn",
  },
  description:
    "Marius (Faeshyn), expert en gestion de communautés Discord : modération professionnelle, administration technique, stratégies d'engagement et gestion des réseaux sociaux.",
  openGraph: {
    title: "Faeshyn — Community Manager Discord",
    description:
      "CEO d'Arvenis, gérant du Café Français et administrateur des communautés de Nico Là et Byilhan.",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
    siteName: "Faeshyn",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`dark js ${display.variable} ${body.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <MotionRoot />
        {children}
      </body>
    </html>
  );
}
