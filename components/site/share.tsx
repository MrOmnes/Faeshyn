"use client";

import { useState } from "react";
import { GhostButton } from "./ui";

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* fall through to copy */
      }
    }
    await copy();
  }

  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent("https://mvriuus.fr/conseils/")}`;

  return (
    <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-white/8 pt-6">
      <p className="mr-auto text-sm text-[#b6a496]">Cet article peut aider quelqu&apos;un ? Partagez-le.</p>
      <GhostButton onClick={share} className="h-10 px-4 text-sm">
        Partager
      </GhostButton>
      <GhostButton onClick={copy} className="h-10 px-4 text-sm">
        {copied ? "Lien copié" : "Copier le lien"}
      </GhostButton>
      <a href={tweet} target="_blank" rel="noreferrer" className="text-sm text-[#b6a496] hover:text-white">
        Partager sur X
      </a>
    </div>
  );
}
