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
  { id: "dpq_JnJgZuQ", title: "Remplacer sa vieille fenêtre de toit par un modèle plus grand ? Ça se déclare aussi.", description: "Fenêtre de toit : la remplacer par un autre modèle demande en général une déclaration préalable, comme pour une création. À l'identique, aucune formalité.", uploadDate: "2026-12-12", short: true, guide: "declaration-prealable-fenetre-de-toit" },
  { id: "FZu5IyKv7yE", title: "Construire un hangar neuf pour porter des panneaux ? Là, on parle permis.", description: "Hangar agricole neuf portant des panneaux : permis de construire au-delà de 20 m², plans par un architecte au-delà de 800 m² de surface de plancher. En zone agricole du PLU, le hangar doit être nécessaire à l'exploitation.", uploadDate: "2026-12-07", short: true, guide: "panneaux-solaires-agricoles-hangar" },
  { id: "7e5228ISRKk", title: "Votre autorisation est accordée. Saviez-vous qu'elle est aussi affichée en mairie ?", description: "Après l'accord, un extrait de l'autorisation est affiché en mairie dans les 8 jours, pendant 2 mois. Sur le terrain, l'affichage est obligatoire dès la notification. Les tiers disposent de 2 mois de recours à compter du premier jour d'affichage continu.", uploadDate: "2026-12-09", short: true, guide: "panneau-affichage-permis-declaration-prealable" },
  { id: "uujgjZai5X8", title: "Le dossier de mairie vous fait peur ? Une seule pièce est obligatoire partout.", description: "Déclaration préalable : seule la pièce DP1, le plan de situation, est exigée dans tous les cas. Les autres (plan de masse, façades, photomontage, photos) dépendent de vos travaux.", uploadDate: "2026-12-07", short: true, guide: "pieces-declaration-prealable-dp1-dp8" },
  { id: "GMFi5FFLXRQ", title: "Deux terrains dans la même commune, deux règles différentes. Comment c'est possible ?", description: "Le plan local d'urbanisme (PLU) découpe la commune en zones aux règles différentes : par exemple, pour une extension, 40 m² en zone urbaine et 20 m² ailleurs, en général. Il peut aussi encadrer couleurs et matériaux.", uploadDate: "2026-12-10", short: true, guide: "declaration-prealable-travaux" },
  { id: "ptGGTYgw-Zg", title: "Isoler sa maison par l'extérieur, à deux pas d'un monument historique ?", description: "Isolation par l'extérieur aux abords d'un monument historique : une déclaration préalable en général, avec consultation de l'architecte des Bâtiments de France. Le délai passe en général à 2 mois et le photomontage est exigé.", uploadDate: "2026-12-12", short: true, guide: "declaration-prealable-isolation-exterieure" },
  { id: "hPIQwPU5jmk", title: "Mairie : feu vert. Mais pour vos panneaux solaires, ce n'est pas fini.", description: "Panneaux solaires : après l'accord de la mairie, l'installation doit être déclarée ou raccordée auprès d'Enedis, et l'attestation de conformité visée par le Consuel avant la mise sous tension.", uploadDate: "2026-12-08", short: true, guide: "raccordement-enedis-consuel-panneaux-solaires" },
  { id: "S4Gk75YmBzk", title: "Panneaux sur un grand hangar : le raccordement dépend de la puissance.", description: "Raccordement d'une installation solaire agricole : jusqu'à 36 kVA en basse tension avec demande en ligne Enedis ; de 36 à 250 kVA en basse tension triphasée ; au-delà, réseau HTA avec poste de livraison privé.", uploadDate: "2026-12-13", short: true, guide: "raccordement-enedis-consuel-panneaux-solaires" },
  { id: "oNe0rgCwTXQ", title: "Pompe à chaleur posée au sol : souvent aucune démarche. Sauf dans un cas.", description: "Pompe à chaleur avec unité au sol : aucune formalité d'urbanisme hors secteur protégé, mais une déclaration préalable en secteur protégé (abords de monument historique, site patrimonial remarquable…).", uploadDate: "2026-12-11", short: true, guide: "declaration-prealable-pompe-a-chaleur" },
  { id: "vmxj24OYV6M", title: "Une pompe à chaleur sur votre balcon, en copropriété ? Commencez par l'assemblée.", description: "Pompe à chaleur en copropriété : une unité fixée sur la façade ou la toiture touche les parties communes, l'autorisation de l'assemblée générale est nécessaire. En façade, une déclaration préalable est en général nécessaire en mairie.", uploadDate: "2026-12-08", short: true, guide: "declaration-prealable-pompe-a-chaleur" },
  { id: "eP70g9KPEZ4", title: "Votre certificat d'urbanisme arrive à expiration ? Il peut être prolongé.", description: "Certificat d'urbanisme : valable 18 mois, il peut être prolongé d'1 an si les règles, servitudes et taxes n'ont pas changé. Demande au moins 2 mois avant la fin de validité, sur papier libre en 2 exemplaires.", uploadDate: "2026-12-11", short: true, guide: "certificat-urbanisme" },
  { id: "CUXjJLSxxd8", title: "Une véranda de cinquante mètres carrés ? Là, on parle permis.", description: "Véranda : en zone urbaine d'un PLU, au-delà de 40 m² c'est un permis de construire (20 m² hors zone urbaine). Pour une maison individuelle, l'instruction dure 2 mois, 3 mois en secteur protégé.", uploadDate: "2026-12-10", short: true, guide: "permis-de-construire-extension-garage-veranda" },
  { id: "lzYs3xV-6B0", title: "Vous remplissez peut-être un vieux formulaire sans le savoir.", description: "Déclaration préalable : le formulaire en vigueur est le cerfa n° 16702*03, accompagné de sa notice officielle n° 51434. Beaucoup de sites citent encore d'anciennes versions.", uploadDate: "2026-12-09", short: true, guide: "cerfa-16702-declaration-prealable" },
  // { id: "xxxxxxxxxxx", title: "…", description: "…", uploadDate: "2026-12-01", durationSec: 58, short: true, guide: "declaration-prealable-panneaux-solaires" },
];

export const youtubeForGuide = (slug: string) => YOUTUBE.filter((v) => v.guide === slug);
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const ytWatch = (v: YouTubeVideo) => (v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`);
export const ytEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;
export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
