"use client";
// Vidéo YouTube en « façade » : rien n'est chargé depuis YouTube avant le clic (ni lecteur ni cookie) ;
// au clic, lecteur youtube-nocookie. Le JSON-LD VideoObject est rendu au build pour Google.
import { useState } from "react";
import { Play } from "lucide-react";
import { type YouTubeVideo, isoDuration, ytEmbed, ytThumb, ytWatch } from "@/data/seo/youtube";
import { JsonLd } from "./JsonLd";

export function YouTubeEmbed({ v }: { v: YouTubeVideo }) {
  const [on, setOn] = useState(false);
  const ld = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: ytThumb(v.id),
    uploadDate: v.uploadDate,
    ...(v.durationSec ? { duration: isoDuration(v.durationSec) } : {}),
    embedUrl: ytEmbed(v.id),
    url: ytWatch(v),
    inLanguage: "fr-FR",
    ...(v.transcript?.length ? { transcript: v.transcript.join(" ") } : {}),
    publisher: { "@id": "https://permizy.com/#organization" },
  };
  const ratio = v.short ? "aspect-[9/16] max-w-xs" : "aspect-video";
  return (
    <figure className="mt-8" data-testid="youtube-video">
      <JsonLd data={ld} />
      <div className={`relative mx-auto w-full overflow-hidden rounded-2xl border border-line bg-ink ${ratio}`}>
        {on ? (
          <iframe
            src={`${ytEmbed(v.id)}?autoplay=1&rel=0`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setOn(true)}
            className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-700 to-ink p-6 text-center text-white"
            data-track={`share:youtube-play`}
            aria-label={`Lire la vidéo : ${v.title}`}
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-brand-700 shadow-xl"><Play className="ml-1 h-7 w-7" /></span>
            <span className="text-lg font-bold leading-snug">{v.title}</span>
            <span className="text-xs text-white/80">Vidéo YouTube : chargée seulement si vous cliquez</span>
          </button>
        )}
      </div>
      <figcaption className="mt-1.5 text-xs text-muted">
        {v.description} <a href={ytWatch(v)} target="_blank" rel="noopener" className="underline">Voir sur YouTube</a>
      </figcaption>
      {v.transcript?.length ? (
        <details className="mt-2 rounded-2xl border border-line bg-white p-4 text-sm">
          <summary className="cursor-pointer font-semibold">Transcription de la vidéo</summary>
          <div className="mt-2 space-y-2 text-muted">{v.transcript.map((t) => <p key={t}>{t}</p>)}</div>
        </details>
      ) : null}
    </figure>
  );
}
