import type { Metadata } from "next";
import Link from "next/link";
import { Play } from "lucide-react";
import { CLUSTERS, guideBySlug } from "@/data/seo/guides";
import { YOUTUBE, ytWatch } from "@/data/seo/youtube";
import { breadcrumbLd, SOCIAL } from "@/lib/seo/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter, SiteHeader } from "@/components/seo/SiteChrome";

export const metadata: Metadata = {
  title: "Vidéos : déclaration préalable, permis, solaire en 1 minute",
  description: "Les vidéos courtes de Permizy : déclaration préalable, permis de construire, panneaux solaires, pompe à chaleur, fenêtres. Chacune renvoie vers son guide sourcé.",
  alternates: { canonical: "/videos/" },
};

export default function VideosPage() {
  const channel = SOCIAL.find((s) => s.label === "YouTube");
  const groups = CLUSTERS.map((c) => ({ c, vids: YOUTUBE.filter((v) => c.slugs.includes(v.guide)) })).filter((g) => g.vids.length);
  return (
    <div className="min-h-screen bg-cream text-ink">
      <JsonLd data={breadcrumbLd([{ name: "Accueil", path: "/" }, { name: "Vidéos", path: "/videos/" }])} />
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-5 pb-16 sm:px-10">
        <h1 className="text-4xl font-extrabold sm:text-5xl">Les démarches de travaux en vidéo</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Une question, une minute, une réponse appuyée sur les sources officielles. Chaque vidéo est intégrée au guide qui détaille la règle.
          {channel && <> Toutes les vidéos sont sur <a href={channel.url} target="_blank" rel="noopener" className="text-brand-700 underline">notre chaîne YouTube</a>.</>}
        </p>
        {groups.map(({ c, vids }) => (
          <section key={c.id} className="mt-10" data-testid={`videos-${c.id}`}>
            <h2 className="text-2xl font-bold">{c.label}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {vids.map((v) => {
                const g = guideBySlug(v.guide)!;
                return (
                  <li key={v.id} className="rounded-3xl bg-white p-5">
                    <p className="flex items-start gap-2 font-bold"><Play className="mt-1 h-4 w-4 shrink-0 text-brand-600" />{v.title}</p>
                    <p className="mt-2 text-sm text-muted">{v.description}</p>
                    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      <Link href={`/${g.slug}/`} className="font-semibold text-brand-700 underline">Voir la vidéo et le guide : {g.h1}</Link>
                      <a href={ytWatch(v)} target="_blank" rel="noopener" className="text-muted underline">YouTube</a>
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <section className="mt-12 rounded-3xl bg-white p-6">
          <h2 className="text-2xl font-bold">Et pour votre adresse ?</h2>
          <p className="mt-2">La vérification est gratuite : Permizy lit le PLU de votre commune et les secteurs protégés, puis prépare le dossier complet à partir de 49 €.</p>
          <Link href="/verifier/" prefetch={false} className="mt-4 inline-flex rounded-full bg-brand-600 px-6 py-3 font-bold text-white" data-track="guide_cta:videos">Vérifier mon adresse</Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
