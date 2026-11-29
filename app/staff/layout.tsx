import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rejoindre l'équipe",
  description: "Candidatures ouvertes pour la modération, l'animation et le support des communautés de Faeshyn.",
};

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return children;
}
