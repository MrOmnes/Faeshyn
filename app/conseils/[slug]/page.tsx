import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/shell";
import { GhostButton, PrimaryButton, SplitText } from "@/components/site/ui";
import { ShareBar } from "@/components/site/share";
import { articles, getArticle } from "@/lib/articles";

type Params = { slug: string };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <Shell locale="fr">
      <main id="main" className="mx-auto w-full max-w-[760px] px-[clamp(16px,4vw,40px)] pt-32 pb-24">
        <Link href="/conseils" className="text-sm text-[#b6a496] hover:text-white">
          ← Tous les conseils
        </Link>
        <p className="mt-8 text-xs font-semibold tracking-[0.16em] text-[#c4a574] uppercase">{article.category}</p>
        <h1 data-split className="is-split mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05] font-bold tracking-[-0.04em]">
          <SplitText text={article.title} />
        </h1>
        <p className="mt-5 flex items-center gap-3 text-sm text-[#b6a496]">
          <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-[#1c1510]">
            <img src="/img/profile-sm.jpg" alt="" className="size-full object-cover" />
          </span>
          Par Faeshyn · {article.date} · {article.minutes} min de lecture
        </p>
        <article className="mt-10 space-y-5 text-[17px] leading-relaxed text-[#e6d6c6]">
          {article.blocks.map((block, index) => {
            if (block.type === "h2") {
              return (
                <h2 key={index} className="font-display pt-4 text-3xl font-semibold tracking-tight text-white">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={index} className="list-disc space-y-2 pl-5 text-[#c5cadb]">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === "code") {
              return (
                <pre key={index} className="overflow-x-auto rounded-2xl border border-white/10 bg-black/30 p-5 text-sm leading-relaxed text-[#e6d6c6]">
                  {block.text}
                </pre>
              );
            }
            if (block.type === "bot") {
              return (
                <section key={index} className="rounded-[22px] border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-2xl font-semibold text-white">{block.name}</h2>
                    {block.badge ? (
                      <span className="rounded-full bg-[#c6a15b]/15 px-2 py-0.5 text-xs font-semibold text-[#c6a15b]">
                        {block.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#c4a574] uppercase">{block.kicker}</p>
                  <p className="mt-3">{block.text}</p>
                  {block.items ? (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#c5cadb]">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              );
            }
            return <p key={index}>{block.text}</p>;
          })}
        </article>
        <ShareBar title={article.title} />
        <aside className="mt-12 rounded-[22px] border border-white/10 bg-white/[0.03] p-7">
          <h2 className="font-display text-2xl font-semibold">Besoin d&apos;un coup de main pour votre serveur ?</h2>
          <p className="mt-2 text-[#b6a496]">Je m&apos;occupe de la structure, de la modération et de l&apos;animation de votre communauté.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <PrimaryButton href="/#contact">Demander un devis</PrimaryButton>
            <GhostButton href="/#diagnostic">Faire le diagnostic</GhostButton>
          </div>
        </aside>
      </main>
    </Shell>
  );
}
