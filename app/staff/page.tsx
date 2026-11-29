"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Shell } from "@/components/site/shell";
import { Eyebrow, PrimaryButton, SectionTitle, SplitText, wordCount } from "@/components/site/ui";
import { ArrowLabel } from "@/components/site/ui";
import { ServiceIcon } from "@/components/site/icons";
import { site } from "@/lib/content";

const roles = [
  {
    icon: "shield",
    title: "Modération",
    text: "Faire respecter le règlement, désamorcer les conflits et veiller à ce que chacun se sente bien sur le serveur.",
  },
  {
    icon: "spark",
    title: "Animation",
    text: "Organiser des événements et des concours, lancer des discussions et faire vivre les salons.",
  },
  {
    icon: "message",
    title: "Support",
    text: "Aider les membres, répondre à leurs questions et traiter les tickets.",
  },
];

const posts = ["Modération", "Animation", "Support", "Autre"];
const slots = ["Quelques heures par semaine", "Un peu chaque jour", "Surtout le week-end"];

export default function StaffPage() {
  const [form, setForm] = useState({
    post: "",
    discord: "",
    age: "",
    email: "",
    slot: "",
    experience: "",
    why: "",
  });
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const age = Number(form.age);
    if (!form.post || !form.discord.trim() || !form.why.trim() || !form.slot) {
      setError("Complète les champs obligatoires pour envoyer ta candidature.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Indique une adresse e-mail valide.");
      return;
    }
    if (!Number.isFinite(age) || age < 16 || age > 99) {
      setError("Indique un âge réel. Les candidatures sont ouvertes à partir de 16 ans.");
      return;
    }
    const body = [
      `Poste: ${form.post}`,
      `Discord: ${form.discord}`,
      `Âge: ${form.age}`,
      `E-mail: ${form.email}`,
      `Disponibilités: ${form.slot}`,
      form.experience ? `Expérience: ${form.experience}` : "",
      "",
      form.why,
    ]
      .filter(Boolean)
      .join("\n");
    setMailto(
      `mailto:${site.email}?subject=${encodeURIComponent("Candidature équipe — Faeshyn")}&body=${encodeURIComponent(body)}`,
    );
    setError("");
  }

  return (
    <Shell locale="fr">
      <main id="main">
        <section className="relative overflow-hidden pt-32 pb-10">
          <div className="pointer-events-none absolute inset-0">
            <div className="aurora absolute inset-0 opacity-70"><span /><span /><span /></div>
            <div className="gridlines absolute inset-0" />
          </div>
          <div className="relative mx-auto grid w-full max-w-[1100px] items-center gap-12 px-[clamp(16px,4vw,40px)] lg:grid-cols-2">
            <div>
              <Eyebrow>Recrutement</Eyebrow>
              <h1 data-split className="is-split font-display text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.98] font-bold tracking-[-0.045em]">
                <SplitText text="Rejoins l'" />
                <em className="grad-text">
                  <SplitText text="équipe." start={wordCount("Rejoins l'")} />
                </em>
              </h1>
              <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-[#b6a496]">
                Je garde sous le coude des personnes motivées pour renforcer mes projets quand le besoin se présente. Tu veux faire partie de l&apos;équipe ? Présente-toi ci-dessous : je reviens vers toi dès qu&apos;une mission correspond à ton profil.
              </p>
              <div className="mt-8">
                <PrimaryButton href="#candidature">
                  <ArrowLabel>Postuler maintenant</ArrowLabel>
                </PrimaryButton>
              </div>
            </div>
            <article data-reveal className="rounded-[22px] border border-white/10 bg-[#16110d] p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
              <p className="border-b border-white/8 pb-3 text-sm font-semibold">📢 | recrutements</p>
              <div className="mt-4 grid grid-cols-[42px_1fr] gap-3">
                <span className="grid size-[42px] place-items-center overflow-hidden rounded-full">
                  <img src="/img/profile-sm.jpg" alt="" className="size-full object-cover" />
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    Faeshyn <span className="rounded bg-[#c4a574]/20 px-1.5 text-[10px] text-[#c4a574]">GÉRANT</span>
                    <span className="ml-2 font-normal text-[#8d7b6c]">Aujourd&apos;hui</span>
                  </p>
                  <p className="mt-2 leading-relaxed text-[#e6d6c6]">
                    <b>📢 Les recrutements sont ouverts !</b>
                    <br />
                    Je cherche des personnes motivées pour renforcer mon équipe sur mes prochains projets.
                  </p>
                  <p className="mt-3 flex flex-wrap gap-2 text-xs">
                    {["🛡️ Modération", "🎉 Animation", "💬 Support"].map((item) => (
                      <span key={item} className="rounded-full border border-white/10 px-2.5 py-1">{item}</span>
                    ))}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1100px] px-[clamp(16px,4vw,40px)] py-16">
          <Eyebrow>Les postes</Eyebrow>
          <SectionTitle before="Trouve ta" em="place" after="." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {roles.map((role, index) => (
              <article
                key={role.title}
                data-reveal
                style={{ ["--d" as string]: index * 90 }}
                className="lift-card rounded-[22px] border border-white/8 bg-white/[0.03] p-6"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="lift-icon grid size-11 place-items-center rounded-2xl border border-white/10 text-[#c4a574]">
                    <ServiceIcon name={role.icon} className="size-5" />
                  </span>
                  <span className="text-sm text-[#8d7b6c]">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold">{role.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#b6a496]">{role.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="candidature" className="mx-auto w-full max-w-[760px] px-[clamp(16px,4vw,40px)] pb-24">
          <Eyebrow>Candidature</Eyebrow>
          <SectionTitle before="Présente-toi." />
          {mailto ? (
            <div className="mt-8 rounded-[22px] border border-white/10 bg-white/[0.03] p-8">
              <p className="font-display text-3xl font-semibold">Merci, ta candidature est prête.</p>
              <p className="mt-3 text-[#b6a496]">
                Ouvre ta messagerie pour l&apos;envoyer. Je reviens vers toi sur Discord ou par e-mail dès qu&apos;une mission correspond à ton profil.
              </p>
              <div className="mt-6">
                <PrimaryButton href={mailto}>Ouvrir ma messagerie</PrimaryButton>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 rounded-[22px] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <p className="text-sm font-semibold">Poste visé</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {posts.map((post) => (
                  <Label key={post} className={`cursor-pointer rounded-full border px-3 py-2 text-sm ${form.post === post ? "border-[#c4a574] bg-[#c4a574]/15" : "border-white/10 text-[#b6a496]"}`}>
                    <input type="radio" className="sr-only" checked={form.post === post} onChange={() => setForm({ ...form, post })} />
                    {post}
                  </Label>
                ))}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Label className="grid gap-2 text-sm text-[#b6a496]">
                  Pseudo Discord
                  <Input required value={form.discord} onChange={(event) => setForm({ ...form, discord: event.target.value })} className="h-12 rounded-xl border-white/10 bg-white/5 px-3" />
                </Label>
                <Label className="grid gap-2 text-sm text-[#b6a496]">
                  Âge
                  <Input required inputMode="numeric" value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} className="h-12 rounded-xl border-white/10 bg-white/5 px-3" />
                </Label>
                <Label className="grid gap-2 text-sm text-[#b6a496] sm:col-span-2">
                  E-mail
                  <Input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="h-12 rounded-xl border-white/10 bg-white/5 px-3" />
                </Label>
              </div>
              <p className="mt-5 text-sm font-semibold">Disponibilités</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {slots.map((slot) => (
                  <Label key={slot} className={`cursor-pointer rounded-full border px-3 py-2 text-sm ${form.slot === slot ? "border-[#c4a574] bg-[#c4a574]/15" : "border-white/10 text-[#b6a496]"}`}>
                    <input type="radio" className="sr-only" checked={form.slot === slot} onChange={() => setForm({ ...form, slot })} />
                    {slot}
                  </Label>
                ))}
              </div>
              <Label className="mt-5 grid gap-2 text-sm text-[#b6a496]">
                Ton expérience (serveurs, rôles…) — facultatif
                <Textarea value={form.experience} onChange={(event) => setForm({ ...form, experience: event.target.value })} className="min-h-24 rounded-xl border-white/10 bg-white/5 px-3 py-3" />
              </Label>
              <Label className="mt-4 grid gap-2 text-sm text-[#b6a496]">
                Pourquoi veux-tu rejoindre l&apos;équipe ?
                <Textarea required value={form.why} onChange={(event) => setForm({ ...form, why: event.target.value })} className="min-h-28 rounded-xl border-white/10 bg-white/5 px-3 py-3" />
              </Label>
              {error ? <p className="mt-3 text-sm text-[#e09878]">{error}</p> : null}
              <div className="mt-6">
                <PrimaryButton type="submit" size="lg">
                  <ArrowLabel>Envoyer ma candidature</ArrowLabel>
                </PrimaryButton>
              </div>
              <p className="mt-4 text-xs text-[#8d7b6c]">Tes informations servent uniquement à étudier ta candidature. Cette démo prépare un e-mail, elle ne stocke rien.</p>
            </form>
          )}
        </section>
      </main>
    </Shell>
  );
}
