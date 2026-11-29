import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { Eyebrow, GhostButton, PrimaryButton, SplitText, wordCount } from "@/components/site/ui";
import { articles } from "@/lib/articles";
import { IconArrowRight } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Conseils",
  description: "Des astuces concrètes pour structurer, animer et faire grandir une communauté Discord.",
};

export default function ConseilsPage() {
  return (
    <Shell locale="fr">
      <main id="main" className="mx-auto w-full max-w-[1100px] px-[clamp(16px,4vw,40px)] pt-32 pb-24">
        <Eyebrow>Conseils</Eyebrow>
        <h1 data-split className="is-split font-display max-w-3xl text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] font-bold tracking-[-0.04em]">
          <SplitText text="Mes conseils pour votre" />{" "}
          <em className="grad-text">
            <SplitText text="serveur." start={wordCount("Mes conseils pour votre")} />
          </em>
        </h1>
        <p data-reveal className="mt-6 max-w-xl text-lg text-[#b6a496]">
          Des astuces concrètes, tirées de mon expérience, pour structurer, animer et faire grandir votre communauté Discord.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {articles.map((article, index) => (
            <Link
              key={article.slug}
              href={`/conseils/${article.slug}`}
              data-reveal
              style={{ ["--d" as string]: (index % 2) * 80 }}
              className="lift-card group rounded-[22px] border border-white/8 bg-white/[0.03] p-6"
            >
              <p className="text-sm text-[#8d7b6c]">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#c4a574] uppercase">
                {article.category} · {article.minutes} min de lecture
              </p>
              <h2 className="mt-3 font-display text-2xl leading-tight font-semibold tracking-tight">{article.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b6a496]">{article.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                Lire l&apos;article <IconArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <aside className="mt-12 rounded-[22px] border border-white/10 bg-white/[0.03] p-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Et votre serveur, où en est-il ?</h2>
          <p className="mt-3 max-w-lg text-[#b6a496]">
            Faites le diagnostic express en une minute, ou parlez-moi directement de votre projet.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryButton href="/#diagnostic">Faire le diagnostic</PrimaryButton>
            <GhostButton href="/#contact">Demander un devis</GhostButton>
          </div>
        </aside>
      </main>
    </Shell>
  );
}
