import type { Metadata } from "next";
import { Home } from "@/components/site/home";

export const metadata: Metadata = {
  title: "Faeshyn — Discord Community Manager",
  description:
    "Marius (Faeshyn), Discord community expert: professional moderation, technical administration, engagement strategy and social media.",
};

export default function EnglishPage() {
  return <Home />;
}
