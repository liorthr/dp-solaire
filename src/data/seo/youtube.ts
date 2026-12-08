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
  {
    id: "DFE-2NIY_T0",
    title: "Une nouvelle fenêtre face au jardin du voisin ? Sortez le mètre.",
    description: "Créer une fenêtre avec vue chez le voisin : 1,90 m en vue droite et 0,60 m en vue oblique par rapport à la limite de propriété, sauf accord écrit du voisin. Créer une ouverture demande en général une déclaration préalable.",
    uploadDate: "2026-12-05",
    short: true,
    guide: "declaration-prealable-fenetres-portes-volets",
  },
  {
    id: "sYU2wA1WeX8",
    title: "DP, PC, CU : trois sigles que tout propriétaire devrait connaître",
    description: "La déclaration préalable pour des travaux de faible importance, le permis de construire pour les projets plus importants, le certificat d'urbanisme pour s'informer sur les règles d'un terrain (ce n'est pas une autorisation).",
    uploadDate: "2026-12-05",
    short: true,
    guide: "declaration-prealable-travaux",
  },
  {
    id: "ryvcd-2EaOY",
    title: "Agrandir sa maison : à partir de quand faut-il un architecte ?",
    description: "Permis de construire d'une maison individuelle : le recours à un architecte est obligatoire si la surface de plancher dépasse 150 m² après travaux. Délai d'instruction : 2 mois en général.",
    uploadDate: "2026-12-06",
    short: true,
    guide: "permis-de-construire-extension-garage-veranda",
  },
  {
    id: "xdar9aSibMU",
    title: "Agriculteurs : votre hangar peut produire de l'électricité. Voici la démarche.",
    description: "Panneaux solaires sur un bâtiment agricole existant : une déclaration préalable en général, déposée au nom de l'exploitation (EARL, GAEC, SCEA).",
    uploadDate: "2026-12-02",
    short: true,
    guide: "panneaux-solaires-agricoles-hangar",
  },
  {
    id: "Uym37dCM4gA",
    title: "Construire sa maison sur son terrain ? C'est un permis de construire.",
    description: "Construire une maison individuelle demande un permis de construire, instruit en 2 mois à compter du dossier complet. Au-delà de 150 m² de surface de plancher, les plans doivent être établis par un architecte.",
    uploadDate: "2026-12-06",
    short: true,
    guide: "permis-de-construire-maison",
  },
  // { id: "xxxxxxxxxxx", title: "…", description: "…", uploadDate: "2026-12-01", durationSec: 58, short: true, guide: "declaration-prealable-panneaux-solaires" },
];

export const youtubeForGuide = (slug: string) => YOUTUBE.filter((v) => v.guide === slug);
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const ytWatch = (v: YouTubeVideo) => (v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`);
export const ytEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;
export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
