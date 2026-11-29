import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Mentions légales" };

export default function LegalPage() {
  return (
    <Shell locale="fr">
      <main id="main" className="mx-auto w-full max-w-[760px] px-[clamp(16px,4vw,40px)] pt-32 pb-24">
        <Link href="/" className="text-sm text-[#b6a496] hover:text-white">← Retour à l&apos;accueil</Link>
        <p className="mt-8 text-xs font-semibold tracking-[0.16em] text-[#c4a574] uppercase">Informations légales</p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight">Mentions légales</h1>
        <p className="mt-3 text-sm text-[#8d7b6c]">Dernière mise à jour : 21 octobre 2026</p>
        <div className="mt-10 space-y-8 text-[17px] leading-relaxed text-[#e6d6c6]">
          <section>
            <h2 className="font-display text-2xl font-semibold text-white">Éditeur du site</h2>
            <p className="mt-3">Le site mvriuus.fr est édité par Faeshyn.</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>Directeur de la publication : Faeshyn</li>
              <li>Contact : <a className="text-white underline decoration-white/30" href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-white">Hébergement</h2>
            <p className="mt-3">
              Cette reconstruction est une application Next.js. Le site d&apos;origine est hébergé par GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-white">Propriété intellectuelle</h2>
            <p className="mt-3">
              Les textes, les visuels, la mise en page, les articles « Conseils » et le diagnostic express appartiennent à Faeshyn, sauf mention contraire. Toute reproduction, même partielle, sans autorisation écrite est interdite.
            </p>
            <p className="mt-3">
              Les noms et les logos des serveurs présentés dans la section « Projets » appartiennent à leurs propriétaires respectifs. Discord est une marque de Discord Inc. ; ce site n&apos;est ni affilié ni approuvé par Discord Inc.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold text-white">Données personnelles</h2>
            <h3 className="mt-4 font-semibold text-white">Formulaires</h3>
            <p className="mt-2">
              Le formulaire de demande de devis et le formulaire de candidature recueillent les informations que vous saisissez : nom ou pseudo, adresse e-mail, pseudo Discord, réponses aux questions et, pour une candidature, votre âge. Dans cette version, elles ne sont pas envoyées à un serveur : le bouton ouvre votre messagerie pour écrire à {site.email}.
            </p>
            <p className="mt-3">
              Ces informations servent uniquement à répondre à votre demande ou à étudier votre candidature. Elles ne sont ni vendues ni cédées.
            </p>
            <h3 className="mt-4 font-semibold text-white">Stockage sur votre appareil</h3>
            <p className="mt-2">
              Le site mémorise uniquement que l&apos;introduction a déjà été vue, le temps de la session. Il n&apos;utilise ni cookies publicitaires ni outil de mesure d&apos;audience.
            </p>
            <h3 className="mt-4 font-semibold text-white">Vos droits</h3>
            <p className="mt-2">
              Conformément au RGPD et à la loi Informatique et Libertés, vous pouvez demander l&apos;accès à vos données, leur rectification ou leur effacement, en écrivant à <a className="text-white underline decoration-white/30" href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez aussi adresser une réclamation à la CNIL.
            </p>
          </section>
          <p>
            Voir aussi les <Link className="text-white underline decoration-white/30" href="/cgu">conditions générales d&apos;utilisation</Link>.
          </p>
        </div>
      </main>
    </Shell>
  );
}
