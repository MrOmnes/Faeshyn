import { Shell } from "@/components/site/shell";
import { PrimaryButton } from "@/components/site/ui";

export default function NotFound() {
  return (
    <Shell locale="fr">
      <main id="main" className="mx-auto flex min-h-[70vh] w-full max-w-[760px] flex-col justify-center px-[clamp(16px,4vw,40px)] pt-24">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#c4a574] uppercase">404</p>
        <h1 data-reveal className="mt-4 font-display text-5xl font-bold tracking-tight">Cette page n&apos;existe pas.</h1>
        <p className="mt-4 max-w-md text-[#b6a496]">Le lien est peut-être ancien, ou le salon a été renommé. Retournez à l&apos;accueil.</p>
        <div className="mt-8">
          <PrimaryButton href="/">Retour à l&apos;accueil</PrimaryButton>
        </div>
      </main>
    </Shell>
  );
}
