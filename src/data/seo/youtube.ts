// Vidéos de la chaîne YouTube Permizy intégrées aux guides (SEO vidéo + temps passé sur la page).
// Ne renseigner que des vidéos réellement publiées : identifiant, titre et date tels qu'affichés sur YouTube.
// Le contenu réglementaire de la description et de la transcription doit être sourcé (service-public, Légifrance…).

export interface YouTubeVideo {
  /** identifiant YouTube (11 caractères, partie après « v= » ou « youtu.be/ » ou « /shorts/ ») */
  id: string;
  title: string;
  /** 50 à 300 caractères, en français, sans promesse d'accord de la mairie */
  description: string;
  /** date de publication sur YouTube (AAAA-MM-JJ) */
  uploadDate: string;
  durationSec?: number;
  /** format vertical (Shorts) */
  short?: boolean;
  /** slug du guide où la vidéo est intégrée ; "" pour la seule page /videos/ */
  guide: string;
  /** transcription ou résumé fidèle de la vidéo (facultatif, mais recommandé pour le référencement) */
  transcript?: string[];
}

export const YOUTUBE: YouTubeVideo[] = [
  // { id: "xxxxxxxxxxx", title: "…", description: "…", uploadDate: "2026-12-01", durationSec: 58, short: true, guide: "declaration-prealable-panneaux-solaires" },
];

export const youtubeForGuide = (slug: string) => YOUTUBE.filter((v) => v.guide === slug);
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const ytWatch = (v: YouTubeVideo) => (v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`);
export const ytEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;
export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
