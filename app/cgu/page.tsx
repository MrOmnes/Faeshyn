import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/shell";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Conditions générales d'utilisation" };

const sections = [
  ["1. Objet", "Les présentes conditions encadrent l'utilisation du site, qui présente les services de gestion de communautés Discord proposés par Faeshyn. En naviguant sur le site, vous les acceptez."],
  ["2. Accès au site", "Le site est gratuit et accessible sans inscription. Faeshyn fait son possible pour qu'il reste disponible, sans pouvoir le garantir : il peut être interrompu pour une maintenance, une mise à jour ou une panne de l'hébergeur."],
  ["3. Services et devis", "Les services décrits sur le site sont présentés à titre indicatif. Chaque prestation fait l'objet d'un devis personnalisé : son contenu, son prix et ses délais sont ceux du devis accepté. Envoyer une demande de devis n'engage à rien."],
  ["4. Diagnostic express", "Le diagnostic express donne un score et des pistes d'amélioration à titre indicatif. Il ne remplace pas une analyse complète de votre serveur."],
  ["5. Candidatures", "Envoyer une candidature depuis la page « Rejoindre l'équipe » ne garantit ni une réponse ni un recrutement."],
  ["6. Contenus du site", "Les articles « Conseils » donnent des informations générales sur la gestion d'un serveur Discord. Ils ne constituent pas un accompagnement personnalisé. Les chiffres des serveurs présentés viennent de Discord et peuvent avoir quelques minutes de retard."],
  ["7. Liens vers d'autres sites", "Le site contient des liens vers des serveurs Discord, des réseaux sociaux et d'autres sites. Faeshyn n'est pas responsable de leur contenu ni de leurs pratiques."],
  ["8. Propriété intellectuelle", "Les contenus du site sont protégés. Le détail figure dans les mentions légales."],
  ["9. Responsabilité", "Faeshyn ne peut être tenu responsable d'un dommage lié à l'utilisation du site, à son interruption ou à une erreur dans les informations affichées."],
  ["10. Modification des conditions", "Ces conditions peuvent être modifiées à tout moment. La date de la dernière mise à jour figure en haut de la page."],
  ["11. Droit applicable", "Les présentes conditions sont soumises au droit français."],
];

export default function TermsPage() {
  return (
    <Shell locale="fr">
      <main id="main" className="mx-auto w-full max-w-[760px] px-[clamp(16px,4vw,40px)] pt-32 pb-24">
        <Link href="/" className="text-sm text-[#b6a496] hover:text-white">← Retour à l&apos;accueil</Link>
        <p className="mt-8 text-xs font-semibold tracking-[0.16em] text-[#c4a574] uppercase">Informations légales</p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight">Conditions générales d&apos;utilisation</h1>
        <p className="mt-3 text-sm text-[#8d7b6c]">Dernière mise à jour : 21 octobre 2026</p>
        <div className="mt-10 space-y-8 leading-relaxed text-[#e6d6c6]">
          {sections.map(([title, text]) => (
            <section key={title}>
              <h2 className="font-display text-2xl font-semibold text-white">{title}</h2>
              <p className="mt-3">{text}</p>
            </section>
          ))}
          <section>
            <h2 className="font-display text-2xl font-semibold text-white">12. Contact</h2>
            <p className="mt-3">
              Pour toute question : <a className="text-white underline decoration-white/30" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </section>
        </div>
      </main>
    </Shell>
  );
}
