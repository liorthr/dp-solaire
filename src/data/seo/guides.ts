// Guides SEO : une page par intention de recherche. Contenu tiré exclusivement des notes vérifiées
// (docs/regulation/*.md) ; chaque affirmation réglementaire renvoie à une source officielle listée en bas de page.
import type { WorksType } from "@/lib/types";

export interface GuideSection {
  h2: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  /** précision sous le tableau (source…) */
  note?: string[];
  /** infographie originale (SVG dans public/guides), jamais présentée comme un document officiel */
  figure?: { src: string; alt: string; caption: string; width: number; height: number; mobile?: { src: string; width: number; height: number } };
}
export interface Guide {
  slug: string;
  /** balise title (≤ 60 caractères, suffixe « | Permizy » ajouté) */
  title: string;
  /** meta description (≤ 155 caractères) */
  description: string;
  h1: string;
  lead: string;
  works: WorksType;
  price?: { label: string; amount: number };
  cta: { label: string; href: string };
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  related: string[];
  updated: string;
}

const SP = (id: string) => `https://www.service-public.gouv.fr/particuliers/vosdroits/${id}`;
const NOTICE = "https://www.formulaires.service-public.gouv.fr/gf/getNotice.do?cerfaNotice=51434&cerfaFormulaire=16700";
const AGRI_SIGNUP = `/connexion/?mode=signup&pro=1&next=${encodeURIComponent("/app/nouveau/?works=pv_agri")}`;

const DP_DELAIS: GuideSection = {
  h2: "Délai de réponse de la mairie",
  list: [
    "1 mois à compter du dépôt du dossier complet, dans le cas général.",
    "2 mois en général en secteur protégé (abords d'un monument historique, site patrimonial remarquable) : la mairie vous le notifie dans le premier mois.",
    "Sans réponse à la fin du délai, vous bénéficiez d'une décision tacite de non-opposition ; un certificat de non-opposition peut être demandé.",
    "Si le dossier est incomplet, la mairie le signale dans le mois ; vous avez 3 mois pour compléter, et le délai repart à réception des pièces.",
  ],
};
const DP_APRES: GuideSection = {
  h2: "Après l'accord",
  list: [
    "Affichez l'autorisation sur le terrain (panneau de plus de 80 cm, visible depuis la voie publique) pendant toute la durée du chantier.",
    "Les tiers disposent de 2 mois de recours à compter du premier jour d'affichage continu.",
    "L'autorisation est périmée si les travaux ne commencent pas dans les 3 ans (prorogeable deux fois un an).",
  ],
};

export const GUIDES: Guide[] = [
  {
    slug: "declaration-prealable-travaux",
    title: "Déclaration préalable de travaux : demande en mairie",
    description: "Travaux concernés, cerfa 16702, pièces DP1 à DP8, dépôt en mairie, délai d'un mois : tout sur la déclaration préalable. Dossier complet en ligne dès 49 €.",
    h1: "Déclaration préalable de travaux : le guide complet",
    lead: "La déclaration préalable est l'autorisation d'urbanisme demandée à la mairie pour des travaux de faible importance, en particulier ceux qui modifient l'aspect extérieur d'une maison. Voici quand elle est obligatoire, comment la remplir, la déposer et ce qui se passe ensuite.",
    works: "pv",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Vérifier gratuitement mon projet", href: "/verifier/" },
    sections: [
      {
        h2: "Déclaration de travaux, demande de travaux, autorisation de travaux : de quoi parle-t-on ?",
        p: ["Dans le langage courant, on parle de « déclaration de travaux », de « demande de travaux en mairie » ou d'« autorisation de travaux ». Pour une maison, il s'agit en pratique de l'une des deux autorisations d'urbanisme : la déclaration préalable (cerfa 16702*03) pour les travaux de faible importance, ou le permis de construire (cerfa 13406*17) pour les projets plus importants. Les deux se déposent à la mairie de la commune du terrain, en ligne ou sur papier."],
      },
      {
        h2: "Pour quels travaux ?",
        p: ["Les travaux qui modifient l'aspect extérieur d'un bâtiment existant relèvent de la déclaration préalable (article R*421-17 a du code de l'urbanisme), de même que certaines petites constructions et extensions. Les cas les plus fréquents :"],
        table: {
          head: ["Travaux", "Formalité habituelle", "Guide"],
          rows: [
            ["Panneaux solaires sur le toit", "Déclaration préalable", "Panneaux solaires"],
            ["Pompe à chaleur ou climatisation en façade ou en toiture", "Déclaration préalable", "Pompe à chaleur"],
            ["Isolation des murs par l'extérieur", "Déclaration préalable", "Isolation extérieure"],
            ["Fenêtres, portes, volets : matériau, couleur ou forme changés", "Déclaration préalable (rien si à l'identique)", "Fenêtres et volets"],
            ["Création ou changement de fenêtre de toit", "Déclaration préalable", "Fenêtre de toit"],
            ["Extension jusqu'à 20 m², ou 40 m² en zone urbaine d'un PLU", "Déclaration préalable (permis au-delà)", "Extension, garage, véranda"],
          ],
        },
        note: ["Sources : service-public F17578, F36778, F37924, F36762, F36766 et F36777. Le règlement d'urbanisme de votre commune (PLU) peut ajouter des règles d'aspect : Permizy le consulte pour votre adresse."],
      },
      {
        h2: "Déclaration préalable ou permis de construire ?",
        p: ["Le permis de construire concerne les projets plus importants : extension de plus de 40 m² en zone urbaine d'un PLU (ou plus de 20 m² si la surface totale dépasse alors 150 m²), plus de 20 m² ailleurs, ou travaux sur un bâtiment inscrit au titre des monuments historiques. Le délai d'instruction d'un permis de maison individuelle est de 2 mois."],
      },
      {
        h2: "Le formulaire et les pièces",
        list: [
          "Formulaire : cerfa n° 16702*03, avec sa notice officielle n° 51434.",
          "DP1, le plan de situation, est la seule pièce exigée dans tous les cas.",
          "Les autres pièces dépendent des travaux : plan de masse (DP2), façades et toitures (DP4), aspect extérieur (DP5), photomontage et photographies (DP6, DP7, DP8) si les travaux sont visibles depuis l'espace public ou en secteur protégé, notice (DP11).",
        ],
      },
      {
        h2: "Comment déposer ?",
        list: [
          "En ligne : depuis le 1er janvier 2022, toutes les communes doivent pouvoir recevoir les demandes par voie électronique, sur leur téléservice ou via le service national AD'AU.",
          "Par courrier recommandé avec accusé de réception, ou en main propre à la mairie contre récépissé : 2 exemplaires, 3 en secteur protégé.",
          "Depuis le 1er janvier 2025, dans les communes de plus de 3 500 habitants, une personne morale (société) doit déposer par voie électronique.",
        ],
        note: ["Sources : notice du cerfa 16702 et service-public F17578."],
      },
      {
        h2: "Les étapes et les délais",
        figure: { src: "/guides/etapes-declaration-prealable.svg", alt: "Frise des étapes d'une déclaration préalable : préparer, déposer, récépissé, instruction d'un mois (deux en secteur protégé), décision ou non-opposition tacite, affichage avec deux mois de recours, travaux sous trois ans puis déclaration d'achèvement.", caption: "Les étapes d'une déclaration préalable (schéma explicatif, non officiel).", width: 960, height: 420, mobile: { src: "/guides/etapes-declaration-prealable-mobile.svg", width: 600, height: 1010 } },
        list: [
          "Instruction : 1 mois à compter du dossier complet, 2 mois en général en secteur protégé.",
          "Sans réponse à la fin du délai : non-opposition tacite ; un certificat peut être demandé.",
          "Après l'accord : affichage sur le terrain pendant tout le chantier ; 2 mois de recours pour les tiers.",
          "Les travaux doivent commencer dans les 3 ans ; à la fin, la déclaration d'achèvement (DAACT, cerfa 13408).",
        ],
      },
      {
        h2: "Le faire soi-même ou se faire aider ?",
        p: ["Vous pouvez remplir et déposer vous-même la déclaration : c'est gratuit auprès de la mairie. La difficulté tient surtout aux plans, au photomontage et aux règles locales (PLU, monuments historiques). Permizy prépare ces pièces à partir de votre adresse et vous guide pour le dépôt ; vous restez le déclarant et la décision appartient à la mairie."],
      },
    ],
    faq: [
      { q: "Qu'est-ce qu'une déclaration de travaux en mairie ?", a: "C'est le nom courant de la déclaration préalable de travaux : l'autorisation d'urbanisme demandée à la mairie, sur le cerfa 16702*03, pour les travaux de faible importance. Les projets plus importants relèvent du permis de construire." },
      { q: "Qu'est-ce qu'une déclaration préalable de travaux ?", a: "C'est l'autorisation d'urbanisme à demander à la mairie avant des travaux de faible importance, notamment ceux qui modifient l'aspect extérieur d'une maison (article R*421-17 du code de l'urbanisme)." },
      { q: "Combien de temps pour obtenir une déclaration préalable ?", a: "1 mois à compter du dépôt du dossier complet, 2 mois en général en secteur protégé. Sans réponse, la non-opposition est tacite (service-public, F17578)." },
      { q: "Peut-on faire une déclaration préalable soi-même ?", a: "Oui : le dépôt en mairie est gratuit et le déclarant peut remplir lui-même le cerfa 16702*03 et préparer les pièces." },
      { q: "Combien coûte une déclaration préalable ?", a: "Le dépôt en mairie est gratuit. Si vous faites préparer le dossier par Permizy, le dossier complet coûte 49 € TTC, payé une fois au téléchargement." },
    ],
    sources: [{ label: "Service-public : déclaration préalable de travaux (F17578)", url: SP("F17578") }, { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE }, { label: "Service-public : cerfa 16702 (R2028)", url: SP("R2028") }, { label: "Service-public : agrandissement (F36777)", url: SP("F36777") }],
    related: ["pieces-declaration-prealable-dp1-dp8", "cerfa-16702-declaration-prealable", "delai-instruction-declaration-prealable", "refus-declaration-prealable", "declaration-prealable-panneaux-solaires", "permis-de-construire-maison", "certificat-urbanisme"],
    updated: "2026-11-20",
  },
  {
    slug: "declaration-prealable-panneaux-solaires",
    title: "Déclaration préalable panneaux solaires : dossier en ligne",
    description: "Panneaux solaires sur le toit : déclaration préalable obligatoire. Plans DP1 à DP8, cerfa 16702 rempli, photomontage : votre dossier complet en ligne pour 49 €.",
    h1: "Déclaration préalable pour des panneaux solaires",
    lead: "Poser des panneaux photovoltaïques sur le toit d'une maison modifie son aspect extérieur : une déclaration préalable de travaux est nécessaire avant l'installation. Permizy prépare le dossier complet à partir de votre adresse.",
    works: "pv",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Vérifier mon projet solaire", href: "/verifier/?w=pv" },
    sections: [
      {
        h2: "Faut-il une autorisation pour des panneaux solaires ?",
        p: ["Oui. Les travaux qui modifient l'aspect extérieur d'un bâtiment existant, comme la pose de panneaux en toiture, relèvent de la déclaration préalable (article R*421-17 a du code de l'urbanisme). Service-public classe expressément le « panneau solaire sur le toit » parmi les travaux soumis à déclaration préalable."],
        table: {
          head: ["Situation", "Formalité"],
          rows: [
            ["Panneaux sur la toiture d'une maison existante", "Déclaration préalable"],
            ["Bâtiment inscrit au titre des monuments historiques", "Permis de construire"],
            ["Au sol, moins de 3 kWc et 1,80 m de haut maximum, hors secteur protégé", "Aucune formalité"],
            ["Au sol, de 3 kWc à 3 MWc, hors secteur protégé", "Déclaration préalable"],
            ["Au sol, 3 MWc ou plus", "Permis de construire"],
          ],
        },
      },
      {
        h2: "Le formulaire : cerfa 16702*03",
        p: ["La déclaration se fait sur le cerfa n° 16702*03 « Déclaration préalable constructions et travaux non soumis à permis de construire ». Beaucoup de sites citent encore d'anciennes versions : Permizy remplit la version en vigueur, champ par champ."],
      },
      {
        h2: "Les pièces du dossier",
        list: [
          "DP1 : plan de situation (obligatoire dans tous les cas).",
          "DP2 : plan de masse, attendu par la plupart des mairies.",
          "DP4 : plans des façades et de la toiture, avant et après.",
          "DP5 : représentation de l'aspect extérieur.",
          "DP6 : document graphique d'insertion (photomontage), DP7 et DP8 : photographies proche et lointaine, si les travaux sont visibles depuis l'espace public ou en secteur protégé.",
          "DP11 : notice décrivant les matériaux et les modalités d'exécution.",
        ],
        p: ["Les photographies DP7 et DP8 doivent être des photos originales. En dépôt papier, prévoyez 2 exemplaires, 3 en secteur protégé."],
      },
      {
        h2: "Monument historique à moins de 500 m ?",
        p: ["Aux abords d'un monument historique ou dans un site patrimonial remarquable, l'architecte des Bâtiments de France est consulté et le délai passe à 2 mois en général. Permizy détecte ces périmètres à partir des servitudes publiées sur le Géoportail de l'Urbanisme et vous le signale avant le dépôt."],
      },
      DP_DELAIS,
      {
        h2: "Et après la mairie : raccordement et Consuel",
        p: ["Une fois l'autorisation obtenue, l'installation doit être déclarée ou raccordée auprès d'Enedis, et l'attestation de conformité visée par le Consuel avant la mise sous tension. Permizy prépare aussi ce pack : schéma unifilaire, dossier technique Consuel pré-rempli, note de calcul et récapitulatif de la demande Enedis."],
      },
      DP_APRES,
    ],
    faq: [
      { q: "Faut-il une déclaration préalable pour des panneaux solaires sur le toit ?", a: "Oui : la pose de panneaux en toiture modifie l'aspect extérieur de la maison et relève de la déclaration préalable (R*421-17 a du code de l'urbanisme), selon service-public.fr." },
      { q: "Quel cerfa pour des panneaux solaires ?", a: "Le cerfa n° 16702*03, « Déclaration préalable constructions et travaux non soumis à permis de construire »." },
      { q: "Combien de temps la mairie a-t-elle pour répondre ?", a: "1 mois à compter du dépôt du dossier complet, 2 mois en général en secteur protégé. Sans réponse, la non-opposition est tacite." },
      { q: "Combien coûte le dossier avec Permizy ?", a: "49 € TTC, payés une seule fois au moment de télécharger le dossier complet. La vérification de votre projet est gratuite." },
    ],
    sources: [
      { label: "Service-public : déclaration préalable de travaux (F17578)", url: SP("F17578") },
      { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE },
      { label: "Service-public : formulaire cerfa 16702 (R2028)", url: SP("R2028") },
    ],
    related: ["declaration-prealable-travaux", "raccordement-enedis-consuel-panneaux-solaires", "pieces-declaration-prealable-dp1-dp8", "declaration-prealable-ombriere-panneaux-au-sol", "panneaux-solaires-agricoles-hangar", "delai-instruction-declaration-prealable", "travaux-abords-monument-historique-abf"],
    updated: "2026-11-19",
  },
  {
    slug: "declaration-prealable-pompe-a-chaleur",
    title: "Pompe à chaleur, climatisation : déclaration préalable ?",
    description: "Pompe à chaleur en façade ou en toiture : déclaration préalable obligatoire. Règles, bruit, voisinage : dossier complet prêt à déposer, dès 49 €.",
    h1: "Déclaration préalable pour une pompe à chaleur",
    lead: "L'unité extérieure d'une pompe à chaleur ou d'une climatisation change souvent l'aspect de la maison. Selon son emplacement, une déclaration préalable est nécessaire : Permizy vous le dit et prépare le dossier.",
    works: "pac",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Vérifier mon projet de pompe à chaleur", href: "/verifier/?w=pac" },
    sections: [
      {
        h2: "Pompe à chaleur : déclaration préalable ou rien ?",
        table: {
          head: ["Emplacement de l'unité extérieure", "Formalité"],
          rows: [
            ["Fixée en façade ou en toiture", "Déclaration préalable"],
            ["Au sol, en secteur protégé", "Déclaration préalable"],
            ["Au sol, hors secteur protégé", "Aucune formalité d'urbanisme"],
          ],
        },
        note: ["Source : service-public.fr, fiche F36778."],
      },
      {
        h2: "Bruit et voisinage",
        p: ["La déclaration ne dispense pas de respecter les règles de bruit du code de la santé publique. Permizy calcule la distance entre l'unité et la limite de propriété à partir du cadastre et vous alerte quand elle est faible, pour choisir le meilleur emplacement."],
      },
      {
        h2: "En copropriété",
        p: ["Une unité fixée sur la façade ou la toiture touche les parties communes : l'autorisation de l'assemblée générale est nécessaire (fiche F36778)."],
      },
      {
        h2: "Les pièces du dossier",
        list: ["DP1 plan de situation, DP2 plan de masse avec la position de l'unité et la distance à la limite.", "DP4 façade avant / après avec l'unité cotée.", "DP5 aspect extérieur, DP11 notice.", "DP6, DP7, DP8 (photomontage et photos) si l'unité est visible depuis la rue ou en secteur protégé."],
      },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une autorisation pour installer une pompe à chaleur ?", a: "Une déclaration préalable est nécessaire si l'unité extérieure est fixée en façade ou en toiture, ou posée au sol en secteur protégé. Au sol hors secteur protégé, aucune formalité d'urbanisme (service-public, F36778)." },
      { q: "Et pour une climatisation ?", a: "Les mêmes règles s'appliquent à l'unité extérieure d'une climatisation réversible (pompe à chaleur air/air)." },
      { q: "Combien coûte le dossier ?", a: "49 € TTC, payés une seule fois au moment de télécharger le dossier complet." },
    ],
    sources: [{ label: "Service-public : pompe à chaleur (F36778)", url: SP("F36778") }, { label: "Service-public : déclaration préalable (F17578)", url: SP("F17578") }],
    related: ["declaration-prealable-travaux", "declaration-prealable-isolation-exterieure", "delai-instruction-declaration-prealable", "travaux-abords-monument-historique-abf"],
    updated: "2026-11-19",
  },
  {
    slug: "declaration-prealable-isolation-exterieure",
    title: "Isolation par l'extérieur : déclaration préalable",
    description: "Isolation thermique par l'extérieur (ITE) : déclaration préalable obligatoire. Surplomb, voisin, couleurs, ABF : votre dossier complet en ligne dès 49 €.",
    h1: "Déclaration préalable pour une isolation par l'extérieur",
    lead: "L'isolation thermique par l'extérieur change l'épaisseur et la finition des façades : c'est une déclaration préalable. Permizy vérifie les points sensibles (surplomb, voisin, secteur protégé) et dessine les plans.",
    works: "ite",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Vérifier mon projet d'isolation", href: "/verifier/?w=ite" },
    sections: [
      {
        h2: "Quelle autorisation pour isoler par l'extérieur ?",
        table: { head: ["Situation", "Formalité"], rows: [["Cas général : l'aspect extérieur change", "Déclaration préalable"], ["Bâtiment inscrit monument historique", "Permis de construire"]] },
        note: ["Sources : service-public F37924 et notice officielle du cerfa 16702."],
      },
      {
        h2: "Les points à vérifier avant de déposer",
        list: [
          "Surplomb du domaine public : l'isolant qui déborde sur le trottoir nécessite l'accord de la commune.",
          "Surplomb de la propriété voisine : une convention avec le voisin est nécessaire.",
          "Couleurs et matériaux : le PLU et le nuancier communal peuvent les encadrer.",
          "Secteur protégé : l'architecte des Bâtiments de France est consulté.",
          "Une dérogation aux règles du PLU est possible pour l'isolation (article L. 152-5) : elle se justifie par une note jointe au dossier.",
        ],
      },
      { h2: "Les pièces du dossier", list: ["DP1, DP2, DP4 (façades avant / après), DP5 et DP11 dans tous les cas.", "DP3 coupe de principe du mur isolé, fournie en complément.", "DP6, DP7, DP8 si les façades sont visibles ou en secteur protégé ; DP8-1 en cas de demande de dérogation."] },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une déclaration préalable pour une isolation par l'extérieur ?", a: "Oui dans le cas général, car l'aspect extérieur est modifié (service-public, F37924). Sur un bâtiment inscrit monument historique, c'est un permis de construire." },
      { q: "Et si l'isolant dépasse sur le trottoir ?", a: "Le surplomb du domaine public demande l'accord de la commune ; celui de la propriété voisine, une convention avec le voisin (F37924)." },
    ],
    sources: [{ label: "Service-public : isolation par l'extérieur (F37924)", url: SP("F37924") }, { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE }],
    related: ["declaration-prealable-travaux", "declaration-prealable-pompe-a-chaleur", "declaration-prealable-fenetres-portes-volets", "delai-instruction-declaration-prealable"],
    updated: "2026-11-19",
  },
  {
    slug: "declaration-prealable-fenetres-portes-volets",
    title: "Changer fenêtres, portes, volets : déclaration préalable ?",
    description: "Fenêtres, portes, volets : à l'identique, aucune formalité ; nouveau matériau ou couleur, déclaration préalable. Règles et dossier en ligne dès 49 €.",
    h1: "Fenêtres, portes et volets : faut-il une déclaration préalable ?",
    lead: "Remplacer des menuiseries à l'identique ne demande aucune formalité. Dès que le matériau, la couleur ou la forme change, ou qu'une ouverture est créée, une déclaration préalable est nécessaire.",
    works: "menuiserie",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Vérifier mon projet de fenêtres", href: "/verifier/?w=menuiserie" },
    sections: [
      {
        h2: "Quand faut-il déclarer ?",
        table: { head: ["Situation", "Formalité"], rows: [["Remplacement à l'identique (même forme, matériau, couleur)", "Aucune formalité"], ["Changement de matériau, de couleur ou de forme", "Déclaration préalable"], ["Création d'une ouverture", "Déclaration préalable"]] },
        note: ["Source : service-public, fiche F36762 (vérifiée le 10/11/2026)."],
      },
      {
        h2: "Distances de vue sur le voisin",
        p: ["Une nouvelle fenêtre avec vue doit respecter 1,90 m en vue droite et 0,60 m en vue oblique par rapport à la limite de propriété, sauf accord écrit du voisin (service-public F76). Ce sont des règles de droit civil, distinctes de l'instruction de la déclaration : Permizy les calcule sur le cadastre pour vous éviter un litige."],
      },
      { h2: "En copropriété ou en secteur protégé", list: ["Copropriété : l'assemblée générale doit autoriser les travaux qui touchent la façade.", "Secteur protégé : l'architecte des Bâtiments de France est consulté."] },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une autorisation pour changer ses fenêtres ?", a: "Pas si le remplacement est à l'identique. Si le matériau, la couleur ou la forme change, une déclaration préalable est nécessaire (service-public, F36762)." },
      { q: "Quelle distance pour une nouvelle fenêtre près du voisin ?", a: "1,90 m en vue droite et 0,60 m en vue oblique, sauf accord écrit du voisin (service-public, F76)." },
    ],
    sources: [{ label: "Service-public : fenêtres, portes, volets (F36762)", url: SP("F36762") }, { label: "Service-public : vues sur le voisin (F76)", url: SP("F76") }],
    related: ["porte-entree-alu-pvc-couleur-declaration-prealable", "declaration-prealable-travaux", "declaration-prealable-fenetre-de-toit", "declaration-prealable-isolation-exterieure", "delai-instruction-declaration-prealable"],
    updated: "2026-11-19",
  },
  {
    slug: "declaration-prealable-fenetre-de-toit",
    title: "Fenêtre de toit (Velux) : déclaration préalable",
    description: "Créer ou changer une fenêtre de toit : déclaration préalable. Distances de vue, combles, ABF : plans de toiture et dossier complet en ligne dès 49 €.",
    h1: "Déclaration préalable pour une fenêtre de toit",
    lead: "Créer une fenêtre de toit ou la remplacer par un autre modèle modifie la toiture : une déclaration préalable est nécessaire. Permizy place les fenêtres sur votre pan de toit et vérifie les distances de vue.",
    works: "velux",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Vérifier mon projet de fenêtre de toit", href: "/verifier/?w=velux" },
    sections: [
      {
        h2: "Quelle formalité ?",
        table: { head: ["Situation", "Formalité"], rows: [["Création d'une fenêtre de toit", "Déclaration préalable"], ["Remplacement par un autre modèle", "Déclaration préalable"], ["Avec aménagement des combles", "Déclaration préalable (seuils de surface à vérifier selon le projet)"]] },
        note: ["Source : service-public, fiche F36766."],
      },
      { h2: "Distances de vue", p: ["La fenêtre de toit doit respecter 1,90 m sans se pencher et 0,60 m en se penchant par rapport à la limite de propriété, sauf accord écrit du voisin (F36766). Permizy mesure cette distance depuis la position réelle de chaque fenêtre."] },
      { h2: "Les plans fournis", list: ["DP2 : emprise des fenêtres et distance à la limite.", "DP4 : pan de toiture en vraie grandeur, fenêtres cotées depuis l'égout et la rive, et façade avant / après.", "Photomontage avec toutes les fenêtres."] },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une déclaration préalable pour poser un Velux ?", a: "Oui pour créer une fenêtre de toit ou la remplacer par un autre modèle (service-public, F36766)." },
      { q: "Quelle distance avec le voisin pour une fenêtre de toit ?", a: "1,90 m sans se pencher, 0,60 m en se penchant, sauf accord écrit du voisin (F36766)." },
    ],
    sources: [{ label: "Service-public : fenêtre de toit (F36766)", url: SP("F36766") }],
    related: ["declaration-prealable-travaux", "declaration-prealable-fenetres-portes-volets", "declaration-prealable-panneaux-solaires", "delai-instruction-declaration-prealable"],
    updated: "2026-11-19",
  },
  {
    slug: "permis-de-construire-extension-garage-veranda",
    title: "Extension, garage, véranda : DP ou permis de construire ?",
    description: "Agrandissement, garage, véranda : seuils de 20, 40 et 150 m² entre déclaration préalable et permis. Dossier en ligne à partir de 49 €, permis 149 €.",
    h1: "Extension, garage, véranda : déclaration préalable ou permis de construire ?",
    lead: "Tout dépend de la surface créée, de la zone du PLU et de la surface totale après travaux. Permizy lit le zonage de votre commune, vous dit quelle autorisation demander et prépare le dossier, permis compris.",
    works: "extension",
    price: { label: "Dossier de permis de construire", amount: 149 },
    cta: { label: "Vérifier mon agrandissement", href: "/verifier/?w=extension" },
    sections: [
      {
        h2: "Les seuils",
        table: {
          head: ["Situation", "Formalité"],
          rows: [
            ["Zone urbaine (U) d'un PLU, jusqu'à 40 m² créés", "Déclaration préalable"],
            ["Zone U, plus de 40 m² créés", "Permis de construire"],
            ["Zone U, plus de 20 m² créés et plus de 150 m² au total après travaux", "Permis de construire"],
            ["Hors zone U, jusqu'à 20 m² créés", "Déclaration préalable"],
            ["Hors zone U, plus de 20 m² créés", "Permis de construire"],
          ],
        },
        figure: { src: "/guides/seuils-extension-dp-permis.svg", alt: "Schéma : en zone urbaine d'un PLU, déclaration préalable jusqu'à 40 m² créés et permis au-delà ; hors zone urbaine, déclaration jusqu'à 20 m² et permis au-delà.", caption: "Seuils de surface pour une extension (schéma explicatif, non officiel).", width: 960, height: 400, mobile: { src: "/guides/seuils-extension-dp-permis-mobile.svg", width: 600, height: 680 } },
        note: ["La surface retenue est la plus grande de l'emprise au sol et de la surface de plancher créées. Sources : service-public F36777 (agrandissement), F36961 (garage), F36768 (véranda)."],
      },
      {
        h2: "Le permis de construire d'une maison individuelle",
        list: [
          "Formulaire : cerfa 13406*17.",
          "Délai d'instruction : 2 mois, 3 mois en secteur protégé.",
          "Architecte obligatoire si la surface de plancher dépasse 150 m² après travaux.",
          "Pièces PCMI1 à PCMI8 : situation, masse, coupe, notice, façades et toitures, insertion, photographies.",
          "L'attestation RE 2020 (PCMI14-1) est établie par un professionnel.",
        ],
        note: ["Source : service-public F1986."],
      },
      DP_APRES,
    ],
    faq: [
      { q: "À partir de quelle surface faut-il un permis de construire pour une extension ?", a: "En zone urbaine d'un PLU : au-delà de 40 m² créés, ou au-delà de 20 m² si la surface totale dépasse 150 m² après travaux. Ailleurs : au-delà de 20 m² (service-public, F36777)." },
      { q: "Faut-il un architecte ?", a: "Oui si la surface de plancher dépasse 150 m² après travaux (service-public, F1986)." },
      { q: "Combien coûte le dossier ?", a: "49 € TTC pour une déclaration préalable, 149 € TTC pour un permis de construire, payés une fois au téléchargement." },
    ],
    sources: [{ label: "Service-public : agrandissement (F36777)", url: SP("F36777") }, { label: "Service-public : garage (F36961)", url: SP("F36961") }, { label: "Service-public : véranda (F36768)", url: SP("F36768") }, { label: "Service-public : permis de construire (F1986)", url: SP("F1986") }],
    related: ["permis-de-construire-maison", "delai-instruction-declaration-prealable", "travaux-abords-monument-historique-abf", "tarifs", "taxe-amenagement-calcul"],
    updated: "2026-11-19",
  },
  {
    slug: "panneaux-solaires-agricoles-hangar",
    title: "Panneaux solaires agricoles : hangar et autorisation",
    description: "Photovoltaïque sur hangar ou bâtiment agricole : déclaration préalable, permis pour un hangar neuf, raccordement fortes puissances. Dossier EARL, GAEC : 239 €.",
    h1: "Panneaux solaires sur bâtiment agricole : l'autorisation et le raccordement",
    lead: "Hangar, stabulation, bâtiment de stockage : Permizy prépare la demande en mairie au nom de l'exploitation (EARL, GAEC, SCEA…) et le dossier de raccordement jusqu'aux fortes puissances.",
    works: "pv",
    price: { label: "Dossier solaire agricole", amount: 239 },
    cta: { label: "Créer mon dossier agricole", href: AGRI_SIGNUP },
    sections: [
      {
        h2: "Quelle autorisation pour un bâtiment agricole ?",
        table: {
          head: ["Projet", "Formalité"],
          rows: [
            ["Panneaux sur un bâtiment agricole existant", "Déclaration préalable (cerfa 16702)"],
            ["Hangar neuf portant les panneaux (plus de 20 m²)", "Permis de construire (cerfa 13409)"],
            ["Hangar neuf de plus de 800 m² de surface de plancher", "Permis de construire, plans par un architecte"],
            ["Au sol, de 3 kWc à 3 MWc, hors secteur protégé", "Déclaration préalable"],
          ],
        },
        note: ["Sources : service-public F17578 et F1986, notice du cerfa 16702. En zone agricole du PLU, un hangar neuf doit être nécessaire à l'exploitation."],
      },
      { h2: "Une demande au nom de la société", p: ["Quand l'exploitation est une société, le cerfa est rempli dans la rubrique « personne morale » : dénomination, SIRET, forme juridique et représentant. Les courriers à la mairie sont rédigés au nom de la société."] },
      {
        h2: "Raccordement selon la puissance",
        table: {
          head: ["Puissance installée", "Raccordement", "Conformité"],
          rows: [
            ["Jusqu'à 36 kVA", "Basse tension, demande en ligne Enedis", "Attestation Consuel"],
            ["De 36 à 250 kVA", "Basse tension triphasée, procédure Enedis-NMO-RES_030E", "Consuel avec dossier SC 143"],
            ["Plus de 250 kVA", "Réseau HTA, poste de livraison privé", "Contrôle de conformité, sans attestation Consuel"],
          ],
        },
        note: ["Sur un site soumis au code du travail, ce qui est généralement le cas d'une exploitation agricole, un rapport de contrôle par un organisme accrédité COFRAC est aussi exigé. Source : photovoltaique.info (ADEME, Hespul)."],
      },
      { h2: "Vente de l'électricité", p: ["Jusqu'à 100 kWc, le tarif d'achat en guichet ouvert s'applique. De 100 à 500 kWc, le soutien passe par l'appel d'offres simplifié « Petit PV » depuis le 22 septembre 2025 ; au-delà de 500 kWc, par les appels d'offres de la CRE."] },
    ],
    faq: [
      { q: "Faut-il une déclaration préalable pour des panneaux sur un hangar agricole existant ?", a: "Oui : la pose de panneaux modifie l'aspect extérieur du bâtiment et relève de la déclaration préalable, comme pour une maison." },
      { q: "Et pour un hangar photovoltaïque neuf ?", a: "La construction d'un bâtiment de plus de 20 m² demande un permis de construire (cerfa 13409). Un architecte est obligatoire au-delà de 800 m² de surface de plancher pour un bâtiment agricole (service-public, F1986)." },
      { q: "Faut-il le Consuel pour une grosse installation ?", a: "L'attestation Consuel concerne les installations de moins de 250 kVA. Au-delà, raccordées en HTA, elles font l'objet d'un contrôle de conformité. Un site agricole demande en plus un rapport de contrôle COFRAC." },
      { q: "Combien coûte le dossier agricole ?", a: "239 € TTC, payés une seule fois au téléchargement du dossier complet." },
    ],
    sources: [
      { label: "Service-public : permis de construire (F1986)", url: SP("F1986") },
      { label: "Service-public : déclaration préalable (F17578)", url: SP("F17578") },
      { label: "photovoltaique.info : seuils de raccordement", url: "https://www.photovoltaique.info/fr/realiser-une-installation/raccordement/bien-choisir-sa-puissance-de-raccordement/connaitre-les-seuils-techniques-et-reglementaires/" },
      { label: "photovoltaique.info : Consuel et rapport de contrôle", url: "https://www.photovoltaique.info/fr/realiser-une-installation/regles-conception-mise-en-oeuvre/normes-electriques-applicables-aux-systemes-pv/attestation-consuel-et-rapport-de-controle/" },
      { label: "photovoltaique.info : appel d'offres 100-500 kWc", url: "https://www.photovoltaique.info/fr/tarifs-dachat-et-autoconsommation/appels-doffres/appel-doffres-simplifie-100-500-kwc/principes-et-conditions-deligibilite/" },
    ],
    related: ["raccordement-enedis-consuel-panneaux-solaires", "declaration-prealable-panneaux-solaires", "tarifs"],
    updated: "2026-11-19",
  },
  {
    slug: "raccordement-enedis-consuel-panneaux-solaires",
    title: "Raccordement Enedis et Consuel : panneaux solaires",
    description: "Raccordement Enedis, attestation Consuel bleue ou violette, dossier SC 144 : les démarches après la mairie, jusqu'aux fortes puissances. Pack prêt à déposer.",
    h1: "Raccordement Enedis et attestation Consuel pour des panneaux solaires",
    lead: "Après l'accord de la mairie, deux démarches restent avant la mise en service : la demande à Enedis et l'attestation de conformité visée par le Consuel. Permizy prépare les deux.",
    works: "pv",
    cta: { label: "Préparer mon dossier solaire", href: "/verifier/?w=pv" },
    sections: [
      {
        h2: "L'attestation Consuel",
        p: ["Toute installation de production de moins de 250 kVA raccordée au réseau et modifiant l'installation intérieure doit avoir, avant sa mise sous tension, une attestation de conformité visée par le Consuel : bleue sans stockage (cerfa 15523), violette avec batterie (cerfa 15524)."],
        table: {
          head: ["Installation", "Dossier technique"],
          rows: [["Micro-onduleurs, sans batterie", "SC 144C2-2"], ["Onduleur central, sans batterie", "SC 144A-5"], ["Onduleur central, avec batterie", "SC 144C-5"], ["Raccordement « cas 4 »", "+ SC 144E et schéma"], ["Plus de 36 kVA", "+ SC 143"]],
        },
      },
      {
        h2: "La demande à Enedis",
        list: [
          "Jusqu'à 36 kVA : demande en ligne, procédure Enedis-PRO-RAC_20E ; même sans injection, l'installation doit être déclarée (convention d'autoconsommation sans injection).",
          "De 36 à 250 kVA : basse tension triphasée, procédure Enedis-NMO-RES_030E, devis sous 3 mois.",
          "Plus de 250 kVA : réseau HTA avec poste de livraison privé.",
        ],
      },
      { h2: "Le contrat d'achat", p: ["Pour une demande complète de raccordement à partir du 5 juin 2026 et jusqu'à 100 kWc, le tarif d'achat est unique : 1,1 c€/kWh injecté, indexé de 2 % par an. La vente de la totalité n'est plus éligible jusqu'à 9 kWc : l'autoconsommation est à privilégier."] },
      { h2: "Ce que Permizy génère", list: ["Schéma unifilaire.", "Dossier technique Consuel pré-rempli.", "Note de calcul (courants, protections, sections, chute de tension).", "Récapitulatif de la demande Enedis et mandat du titulaire du compteur."] },
    ],
    faq: [
      { q: "Le Consuel est-il obligatoire pour des panneaux solaires ?", a: "Oui pour une installation de moins de 250 kVA raccordée au réseau qui modifie l'installation intérieure : l'attestation de conformité doit être visée avant la mise sous tension." },
      { q: "Attestation Consuel bleue ou violette ?", a: "Bleue sans stockage (cerfa 15523), violette avec batterie (cerfa 15524)." },
      { q: "Quel tarif de rachat du surplus ?", a: "Pour une demande complète à partir du 5 juin 2026, jusqu'à 100 kWc : 1,1 c€/kWh, indexé de 2 % par an (arrêté du 1er juin 2026 modifiant l'arrêté S21)." },
    ],
    sources: [
      { label: "Consuel : dossiers techniques", url: "https://www.consuel.com/dossiers-techniques/" },
      { label: "photovoltaique.info : attestation Consuel", url: "https://www.photovoltaique.info/fr/realiser-une-installation/regles-conception-mise-en-oeuvre/normes-electriques-applicables-aux-systemes-pv/attestation-consuel-et-rapport-de-controle/" },
      { label: "photovoltaique.info : raccordement jusqu'à 36 kVA", url: "https://www.photovoltaique.info/fr/realiser-une-installation/raccordement/raccordement-inf-36-kva/" },
      { label: "photovoltaique.info : arrêté du 1er juin 2026", url: "https://www.photovoltaique.info/fr/actualites/detail/arrete-s21-detail-des-modifications-et-nouveau-tarif-unique/" },
    ],
    related: ["declaration-prealable-panneaux-solaires", "panneaux-solaires-agricoles-hangar"],
    updated: "2026-11-19",
  },
  {
    slug: "delai-instruction-declaration-prealable",
    title: "Délai de réponse d'une déclaration préalable",
    description: "1 mois, 2 mois en secteur protégé, accord tacite, dossier incomplet, affichage, recours : le délai d'une déclaration préalable. Dossier dès 49 €.",
    h1: "Combien de temps pour obtenir une déclaration préalable ?",
    lead: "La mairie a en principe 1 mois pour répondre à une déclaration préalable complète. Voici les exceptions, ce qui se passe sans réponse et les étapes après l'accord.",
    works: "pv",
    cta: { label: "Vérifier mon projet", href: "/verifier/" },
    sections: [
      DP_DELAIS,
      { h2: "Comment se calcule le délai ?", p: ["Le délai se calcule de date à date et peut se terminer un dimanche ou un jour férié (notice officielle du cerfa 16702). Il part du dépôt du dossier complet ; une demande de pièces le suspend jusqu'à leur réception."] },
      DP_APRES,
      { h2: "En cas de refus (opposition)", p: ["Vous pouvez former un recours gracieux auprès du maire, puis un recours contentieux devant le tribunal administratif dans un délai de 2 mois."] },
      { h2: "Permis de construire : 2 mois", p: ["Pour un permis de construire de maison individuelle, le délai est de 2 mois, 3 mois en secteur protégé (service-public F1986)."] },
    ],
    faq: [
      { q: "Quel est le délai d'une déclaration préalable ?", a: "1 mois à compter du dépôt du dossier complet ; 2 mois en général en secteur protégé (service-public, F17578)." },
      { q: "Que se passe-t-il si la mairie ne répond pas ?", a: "À la fin du délai, vous bénéficiez d'une décision tacite de non-opposition. Un certificat peut être demandé à la mairie." },
      { q: "Combien de temps dure une déclaration préalable ?", a: "Elle est périmée si les travaux ne commencent pas dans les 3 ans, ou s'ils sont interrompus plus d'un an. Elle peut être prorogée deux fois un an." },
    ],
    sources: [{ label: "Service-public : déclaration préalable (F17578)", url: SP("F17578") }, { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE }, { label: "Service-public : permis de construire (F1986)", url: SP("F1986") }],
    related: ["declaration-prealable-travaux", "refus-declaration-prealable", "declaration-prealable-panneaux-solaires", "cerfa-16702-declaration-prealable", "travaux-abords-monument-historique-abf", "permis-de-construire-maison", "panneau-affichage-permis-declaration-prealable"],
    updated: "2026-11-19",
  },
  {
    slug: "travaux-abords-monument-historique-abf",
    title: "Travaux près d'un monument historique : l'avis de l'ABF",
    description: "Maison à moins de 500 m d'un monument historique ou en site patrimonial : consultation de l'ABF, délai de 2 mois, pièces en plus. Vérification gratuite.",
    h1: "Travaux aux abords d'un monument historique : ce qui change",
    lead: "Si votre maison est dans le périmètre d'un monument historique ou d'un site patrimonial remarquable, l'architecte des Bâtiments de France (ABF) est consulté. Permizy le détecte à partir de votre adresse.",
    works: "pv",
    cta: { label: "Vérifier mon adresse", href: "/verifier/" },
    sections: [
      { h2: "Le périmètre des abords", p: ["Les abords d'un monument historique correspondent au périmètre délimité des abords lorsqu'il existe ; à défaut, aux immeubles visibles du monument ou visibles en même temps que lui, situés à moins de 500 m. La covisibilité est appréciée par l'ABF."] },
      { h2: "Ce qui change pour votre dossier", list: ["Le délai d'instruction passe en général à 2 mois pour une déclaration préalable.", "Le photomontage (DP6) et les photographies (DP7, DP8) sont exigés.", "En dépôt papier : 3 exemplaires au lieu de 2."] },
      { h2: "Comment Permizy le détecte", p: ["Permizy lit les servitudes d'utilité publique publiées sur le Géoportail de l'Urbanisme (abords de monuments historiques, sites patrimoniaux remarquables, sites inscrits et classés) et mesure la distance au monument le plus proche. Si un monument est proche mais que le périmètre n'est pas numérisé, vous êtes prévenu."] },
    ],
    faq: [
      { q: "Ma maison est-elle dans le périmètre d'un monument historique ?", a: "Saisissez votre adresse sur Permizy : les servitudes du Géoportail de l'Urbanisme sont lues automatiquement et la distance au monument le plus proche est affichée." },
      { q: "Le délai est-il plus long près d'un monument historique ?", a: "Oui : en secteur protégé, la mairie notifie en général un délai de 2 mois pour une déclaration préalable (service-public, F17578)." },
    ],
    sources: [{ label: "Service-public : déclaration préalable (F17578)", url: SP("F17578") }, { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE }, { label: "Géoportail de l'Urbanisme", url: "https://www.geoportail-urbanisme.gouv.fr/" }],
    related: ["declaration-prealable-panneaux-solaires", "delai-instruction-declaration-prealable", "declaration-prealable-isolation-exterieure"],
    updated: "2026-11-19",
  },
  {
    slug: "pieces-declaration-prealable-dp1-dp8",
    title: "Pièces d'une déclaration préalable : DP1 à DP11",
    description: "Plan de situation DP1, plan de masse DP2, façades DP4, photomontage DP6, photos DP7-DP8 : les pièces à joindre. Dossier complet prêt dès 49 €.",
    h1: "Les pièces d'une déclaration préalable, de DP1 à DP11",
    lead: "Le dossier de déclaration préalable se compose du cerfa et de pièces numérotées DP1, DP2… Toutes ne sont pas exigées à chaque fois : voici à quoi sert chacune et quand la fournir.",
    works: "pv",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Générer mes pièces DP1 à DP8", href: "/verifier/" },
    sections: [
      {
        h2: "Ce que dit la notice officielle",
        p: ["« Seule la pièce DP1 est à joindre obligatoirement dans tous les cas. DP2 n'est nécessaire que lorsque le projet crée une construction ou modifie le volume d'une construction existante. DP5 n'est à fournir que lorsque l'aspect extérieur est modifié. » (notice du cerfa 16702, n° 51434)."],
      },
      {
        h2: "Le détail des pièces",
        table: {
          head: ["Pièce", "Contenu", "Quand la fournir"],
          rows: [
            ["DP1", "Plan de situation du terrain, avec les points et angles de prise de vue des photos", "Toujours"],
            ["DP2", "Plan de masse : échelle, nord, cotes", "Construction créée ou volume modifié ; attendu par la plupart des mairies"],
            ["DP3", "Plan en coupe", "Profil du terrain modifié"],
            ["DP4", "Plans des façades et des toitures, avant et après", "Façades ou toiture modifiées"],
            ["DP5", "Représentation de l'aspect extérieur", "Aspect extérieur modifié"],
            ["DP6", "Document graphique d'insertion (photomontage)", "Travaux visibles depuis l'espace public, ou en secteur protégé"],
            ["DP7", "Photographie de l'environnement proche", "Mêmes cas que DP6"],
            ["DP8", "Photographie du paysage lointain", "Mêmes cas que DP6"],
            ["DP11", "Notice des matériaux et modalités d'exécution", "Certains secteurs protégés ; utile dans tous les cas pour décrire le projet"],
          ],
        },
        note: ["Les photographies DP7 et DP8 doivent être des photos originales, pas des photocopies (notice 51434). Dans le cerfa 16702*03, ces pièces sont numérotées DPC1 à DPC8."],
      },
      {
        h2: "Combien d'exemplaires ?",
        list: ["Dépôt en ligne : un seul envoi.", "Dépôt papier, cas général : 2 exemplaires.", "Secteur protégé (site patrimonial remarquable, abords de monument historique, site classé ou inscrit) : 3 exemplaires, plus 2 exemplaires supplémentaires du plan de situation."],
        note: ["Source : service-public F17578."],
      },
      {
        h2: "Ce que Permizy génère à votre place",
        p: ["À partir de votre adresse, Permizy dessine le plan de situation et le plan de masse sur le cadastre, les façades avant / après, le photomontage à partir de votre photo, la notice et le bordereau des pièces, puis remplit le cerfa et coche les bonnes cases."],
      },
    ],
    faq: [
      { q: "Quelle pièce est obligatoire dans une déclaration préalable ?", a: "Seule la DP1, le plan de situation, est obligatoire dans tous les cas ; les autres dépendent des travaux (notice officielle du cerfa 16702)." },
      { q: "Qu'est-ce que le DP6 ?", a: "Le document graphique d'insertion, en pratique un photomontage montrant le projet dans son environnement. Il est exigé si les travaux sont visibles depuis l'espace public ou en secteur protégé." },
      { q: "Combien d'exemplaires pour une déclaration préalable papier ?", a: "2 exemplaires dans le cas général, 3 en secteur protégé avec 2 plans de situation supplémentaires (service-public, F17578)." },
    ],
    sources: [{ label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE }, { label: "Service-public : déclaration préalable (F17578)", url: SP("F17578") }],
    related: ["declaration-prealable-travaux", "cerfa-16702-declaration-prealable", "declaration-prealable-panneaux-solaires", "delai-instruction-declaration-prealable"],
    updated: "2026-11-20",
  },
  {
    slug: "cerfa-16702-declaration-prealable",
    title: "Cerfa 16702*03 : formulaire de déclaration préalable",
    description: "Le cerfa 16702*03 est le formulaire de déclaration préalable en vigueur : rubriques, pièces, dépôt et fin de travaux. Cerfa rempli en ligne dès 49 €.",
    h1: "Cerfa 16702*03 : le formulaire de déclaration préalable",
    lead: "Pour une déclaration préalable de travaux, le formulaire en vigueur est le cerfa n° 16702*03. Beaucoup de sites citent encore d'anciennes versions : voici l'essentiel pour ne pas se tromper.",
    works: "pv",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Remplir mon cerfa automatiquement", href: "/verifier/" },
    sections: [
      {
        h2: "Quel formulaire ?",
        list: [
          "Cerfa n° 16702*03 : « Déclaration préalable constructions et travaux non soumis à permis de construire ».",
          "Il est accompagné d'une notice officielle (n° 51434) qui détaille les cas et les pièces.",
          "Pour un permis de construire de maison individuelle, c'est le cerfa 13406 ; pour les autres constructions, le cerfa 13409.",
        ],
        note: ["Source : service-public, fiche R2028 (vérifiée le 19/10/2026)."],
      },
      {
        h2: "Les rubriques à remplir",
        list: [
          "Identité du déclarant : particulier (nom, prénom, date et lieu de naissance) ou personne morale (dénomination, SIRET, type de société, représentant).",
          "Coordonnées du déclarant.",
          "Le terrain : adresse et références cadastrales (préfixe, section, numéro, superficie).",
          "Le projet : nature des travaux et courte description.",
          "Les protections : site patrimonial remarquable, abords de monument historique, site classé.",
          "L'engagement : lieu, date et signature.",
          "Le bordereau des pièces jointes (DPC1 à DPC8 et suivantes).",
        ],
      },
      {
        h2: "Après les travaux : la DAACT",
        p: ["À la fin des travaux, la déclaration attestant l'achèvement et la conformité des travaux (DAACT) se fait sur le cerfa 13408*14 (service-public, fiche R1978)."],
      },
      {
        h2: "Le cerfa rempli pour vous",
        p: ["Permizy remplit le PDF officiel champ par champ : identité, adresse, parcelles lues sur le cadastre, description du projet, cases des secteurs protégés détectés et bordereau des pièces. Avant le téléchargement, il vous demande ce qui manque (par exemple la date et la commune de naissance) pour que le cerfa ne parte pas incomplet."],
      },
    ],
    faq: [
      { q: "Quel est le cerfa de la déclaration préalable ?", a: "Le cerfa n° 16702*03, « Déclaration préalable constructions et travaux non soumis à permis de construire » (service-public, R2028)." },
      { q: "Quel cerfa pour déclarer la fin des travaux ?", a: "La DAACT, cerfa n° 13408*14 (service-public, R1978)." },
      { q: "Faut-il indiquer la date de naissance ?", a: "Oui pour un particulier : la rubrique « identité du déclarant » demande la date et le lieu de naissance. Une société indique sa dénomination et son SIRET." },
    ],
    sources: [{ label: "Service-public : cerfa 16702 (R2028)", url: SP("R2028") }, { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE }, { label: "Service-public : DAACT, cerfa 13408 (R1978)", url: SP("R1978") }],
    related: ["declaration-prealable-travaux", "pieces-declaration-prealable-dp1-dp8", "delai-instruction-declaration-prealable", "declaration-prealable-panneaux-solaires"],
    updated: "2026-11-20",
  },
  {
    slug: "declaration-prealable-ombriere-panneaux-au-sol",
    title: "Panneaux solaires au sol, ombrière : quelle autorisation ?",
    description: "Panneaux au sol ou ombrière : aucune formalité sous 3 kWc et 1,80 m, déclaration préalable jusqu'à 3 MWc, permis au-delà. Seuils et secteurs protégés.",
    h1: "Panneaux solaires au sol et ombrières : déclaration préalable ou permis ?",
    lead: "Pour des panneaux posés au sol ou une ombrière (parking, terrasse), l'autorisation dépend de la puissance crête, de la hauteur et du secteur. Les seuils ont changé pour les demandes déposées depuis le 1er décembre 2024.",
    works: "pv",
    cta: { label: "Vérifier mon projet", href: "/verifier/?w=pv" },
    sections: [
      {
        h2: "Les seuils",
        table: {
          head: ["Puissance crête", "Hauteur", "Cas général", "Secteur protégé"],
          rows: [
            ["Moins de 3 kWc", "1,80 m maximum", "Aucune formalité", "Déclaration préalable"],
            ["Moins de 3 kWc", "Plus de 1,80 m", "Déclaration préalable", "Déclaration préalable"],
            ["De 3 kWc à 3 MWc", "Toute", "Déclaration préalable", "Permis de construire"],
            ["3 MWc ou plus", "Toute", "Permis de construire", "Permis de construire"],
          ],
        },
        note: ["Articles R. 421-2, R. 421-9, R. 421-11 et R. 421-1 du code de l'urbanisme. Le seuil entre déclaration et permis est passé de 1 MWc à 3 MWc pour les demandes déposées à compter du 1er décembre 2024 (décret du 13 novembre 2024). Sources : notice du cerfa 16702 et photovoltaique.info."],
      },
      {
        h2: "Évaluation environnementale",
        p: ["Pour les installations au sol, l'évaluation environnementale systématique s'applique toujours à partir de 1 MWc, indépendamment de l'autorisation d'urbanisme (photovoltaique.info)."],
      },
      {
        h2: "En zone agricole ou naturelle",
        p: ["Au sol sur des terres agricoles, naturelles ou forestières, l'agrivoltaïsme et les installations compatibles avec l'activité agricole sont encadrés par la loi du 10 mars 2023 et le décret du 8 avril 2024. Ces projets demandent une étude au cas par cas : Permizy en signale l'enjeu mais ne génère pas encore ces dossiers."],
      },
    ],
    faq: [
      { q: "Faut-il une autorisation pour des panneaux solaires au sol ?", a: "Pas en dessous de 3 kWc et 1,80 m de haut, hors secteur protégé. De 3 kWc à 3 MWc, une déclaration préalable ; à partir de 3 MWc, un permis de construire (code de l'urbanisme, R. 421-2, R. 421-9 et R. 421-1)." },
      { q: "Et pour une ombrière de parking ?", a: "Depuis le 1er décembre 2024, les ombrières intégrant des panneaux suivent les mêmes seuils que les installations au sol (photovoltaique.info)." },
    ],
    sources: [
      { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE },
      { label: "photovoltaique.info : seuil du permis pour ombrières et installations au sol", url: "https://www.photovoltaique.info/fr/actualites/detail/urbanisme-rehaussement-du-seuil-du-permis-de-construire-pour-les-ombrieres-et-les-installations-au-sol/" },
    ],
    related: ["declaration-prealable-panneaux-solaires", "panneaux-solaires-agricoles-hangar", "raccordement-enedis-consuel-panneaux-solaires"],
    updated: "2026-11-20",
  },
  {
    slug: "permis-de-construire-maison",
    title: "Permis de construire : demande, cerfa, délai, en ligne",
    description: "Demande de permis de construire : quand il est obligatoire, cerfa 13406, pièces, dépôt en ligne, délai de 2 mois, architecte. Dossier d'extension : 149 €.",
    h1: "Permis de construire : comment faire la demande",
    lead: "Le permis de construire est l'autorisation exigée pour les projets plus importants qu'une déclaration préalable : grande extension, garage ou véranda au-delà des seuils, construction neuve. Voici quand il faut le demander, ce que contient le dossier et combien de temps attendre.",
    works: "extension",
    price: { label: "Dossier de permis de construire", amount: 149 },
    cta: { label: "Préparer ma demande de permis", href: "/verifier/?w=extension&intent=pc" },
    sections: [
      {
        h2: "Quand faut-il un permis de construire ?",
        table: {
          head: ["Projet", "Autorisation"],
          rows: [
            ["Extension en zone urbaine (U) d'un PLU, jusqu'à 40 m² créés", "Déclaration préalable"],
            ["Extension en zone U de plus de 40 m², ou de plus de 20 m² portant le total au-delà de 150 m²", "Permis de construire"],
            ["Extension hors zone U de plus de 20 m²", "Permis de construire"],
            ["Travaux sur un bâtiment inscrit au titre des monuments historiques", "Permis de construire"],
            ["Construction d'un bâtiment de plus de 20 m²", "Permis de construire"],
          ],
        },
        note: ["Sources : service-public F36777 (agrandissement), F1986 (permis de construire) et notice du cerfa 16702. La surface retenue est la plus grande de l'emprise au sol et de la surface de plancher créées."],
      },
      {
        h2: "Le formulaire et les pièces",
        list: [
          "Cerfa 13406*17 pour une maison individuelle et ses annexes (extension, garage, véranda) ; cerfa 13409*17 pour les autres constructions (service-public R11637 et R20835).",
          "PCMI1 plan de situation, PCMI2 plan de masse, PCMI3 plan en coupe, PCMI4 notice, PCMI5 plans des façades et toitures, PCMI6 document graphique d'insertion, PCMI7 et PCMI8 photographies proche et lointaine.",
          "Attestation de prise en compte de la réglementation environnementale (PCMI14-1) lorsqu'elle est exigée : elle est établie par un professionnel.",
        ],
      },
      {
        h2: "Faut-il un architecte ?",
        p: ["Oui si la surface de plancher dépasse 150 m² après travaux (service-public F1986). En dessous, le particulier qui construit pour lui-même peut établir son dossier sans architecte. Pour un bâtiment agricole, le seuil est de 800 m² de surface de plancher."],
      },
      {
        h2: "Déposer son permis de construire en ligne",
        list: [
          "La demande peut être envoyée par internet, sur le téléservice de la commune ou via le service national d'assistance aux demandes d'autorisation d'urbanisme (AD'AU).",
          "L'accusé de réception électronique vaut récépissé : il indique le numéro d'enregistrement du dossier et la date à partir de laquelle les travaux pourront commencer.",
          "Une société (personne morale) doit obligatoirement déposer par internet si le projet se situe dans une commune de plus de 3 500 habitants.",
        ],
        note: ["Source : service-public F1986 (vérifiée le 13/02/2026)."],
      },
      {
        h2: "Dépôt et délai",
        list: [
          "Délai d'instruction : 2 mois pour une maison individuelle (3 mois pour les autres projets) ; en secteur protégé, 3 mois pour une maison individuelle (service-public F1986).",
          "Dossier incomplet : la mairie réclame les pièces manquantes dans le mois ; vous avez 3 mois pour les fournir, et le délai ne démarre qu'une fois le dossier complet.",
          "Dépôt papier : 4 dossiers complets, plus 5 exemplaires supplémentaires des plans de situation, de masse et en coupe ; un exemplaire de plus en site patrimonial remarquable ou aux abords d'un monument historique (cerfa 13406, cadre 8).",
          "Dans les 90 jours suivant l'achèvement : déclaration des éléments nécessaires au calcul de la taxe d'aménagement (cerfa 13406, cadre 8).",
          "Avant les travaux : déclaration d'ouverture de chantier ; le permis est valable 3 ans ; à la fin, déclaration attestant l'achèvement et la conformité des travaux (DAACT).",
        ],
      },
      {
        h2: "Ce que Permizy prépare",
        p: ["À partir de votre adresse et des dimensions de l'extension, Permizy lit le zonage du PLU, vous dit si un permis est nécessaire, dessine les pièces PCMI1 à PCMI8, remplit le cerfa 13406 et prépare le courrier. Les volumes complexes ou à étage relèvent d'un architecte."],
      },
    ],
    faq: [
      { q: "Quand faut-il un permis de construire pour une extension ?", a: "En zone urbaine d'un PLU, au-delà de 40 m² créés, ou au-delà de 20 m² si la surface totale dépasse alors 150 m² ; ailleurs, au-delà de 20 m² (service-public, F36777)." },
      { q: "Quel est le délai d'un permis de construire de maison individuelle ?", a: "2 mois à compter du dépôt du dossier complet, 3 mois en secteur protégé (service-public, F1986)." },
      { q: "Peut-on faire sa demande de permis de construire en ligne ?", a: "Oui : la demande peut être envoyée par internet ; l'accusé de réception électronique vaut récépissé. C'est obligatoire pour une société dans les communes de plus de 3 500 habitants (service-public, F1986)." },
      { q: "Faut-il un architecte pour un permis de construire ?", a: "Oui si la surface de plancher dépasse 150 m² après travaux ; 800 m² pour un bâtiment agricole (service-public, F1986)." },
      { q: "Combien coûte le dossier avec Permizy ?", a: "149 € TTC pour un permis de construire, payés une fois au téléchargement du dossier complet." },
    ],
    sources: [{ label: "Service-public : permis de construire (F1986)", url: SP("F1986") }, { label: "Service-public : agrandissement (F36777)", url: SP("F36777") }, { label: "Notice officielle du cerfa 16702 (n° 51434)", url: NOTICE }],
    related: ["cerfa-permis-de-construire", "permis-de-construire-extension-garage-veranda", "declaration-prealable-travaux", "panneaux-solaires-agricoles-hangar", "tarifs", "taxe-amenagement-calcul", "certificat-urbanisme"],
    updated: "2026-11-23",
  },
  {
    slug: "refus-declaration-prealable",
    title: "Refus de déclaration préalable : que faire ?",
    description: "Opposition de la mairie à votre déclaration préalable : recours gracieux en 1 mois, tribunal en 2 mois, ABF, ou nouveau dossier corrigé dès 49 €.",
    h1: "Refus de déclaration préalable : que faire ?",
    lead: "Quand la mairie refuse une déclaration préalable, elle prend un arrêté d'opposition qui indique les motifs et les voies de recours. Vous pouvez contester la décision, ou corriger le projet et déposer un nouveau dossier.",
    works: "pv",
    cta: { label: "Préparer un dossier corrigé", href: "/verifier/" },
    sections: [
      {
        h2: "Les décisions possibles",
        list: [
          "Accord, ou absence de réponse dans le délai : décision tacite de non-opposition ; un certificat de non-opposition peut être demandé.",
          "Accord avec prescriptions : les travaux doivent respecter les règles imposées par l'arrêté.",
          "Refus : arrêté d'opposition, avec les motifs et les voies et délais de recours.",
          "Sursis à statuer : la décision est reportée, au maximum 2 ans.",
        ],
        note: ["Le maire peut aussi retirer une non-opposition qu'il estime illégale dans les 3 mois suivant la décision. Source : service-public F17578."],
      },
      {
        h2: "Contester le refus",
        table: {
          head: ["Recours", "Auprès de", "Délai"],
          rows: [
            ["Recours gracieux", "Le maire", "1 mois à compter de la notification du refus"],
            ["Recours hiérarchique (commune sans PLU ni carte communale)", "Le préfet", "Dans le même délai d'1 mois"],
            ["Recours contentieux", "Le tribunal administratif", "2 mois à compter de la notification du refus ou du rejet implicite de votre recours"],
          ],
        },
        list: [
          "Sans réponse du maire ou du préfet dans les 2 mois, le recours est rejeté.",
          "Le délai de 2 mois devant le juge reste le même si vous avez d'abord fait un recours gracieux ; les deux peuvent être faits en même temps.",
          "L'avocat n'est pas obligatoire ; le recours peut se faire par le téléservice Télérecours citoyens, en main propre ou en recommandé.",
        ],
        note: ["Source : service-public F17578 (vérifiée le 22/10/2026)."],
      },
      {
        h2: "Refus fondé sur l'avis de l'architecte des Bâtiments de France",
        p: ["En site patrimonial remarquable ou aux abords d'un monument historique, si le refus est motivé par un avis défavorable de l'ABF, un recours administratif préalable obligatoire doit être fait auprès du préfet de région avant de saisir le juge administratif (service-public F17578)."],
      },
      {
        h2: "Corriger le projet et redéposer",
        p: ["Souvent, le plus rapide est de lire les motifs de l'arrêté, d'adapter le projet (implantation, matériaux, couleurs, dimensions) et de déposer une nouvelle déclaration. Permizy refait les plans, le photomontage et le cerfa à partir des nouvelles caractéristiques, et vous signale les règles du PLU et les périmètres protégés de votre adresse."],
      },
    ],
    faq: [
      { q: "Combien de temps pour contester un refus de déclaration préalable ?", a: "1 mois pour un recours gracieux auprès du maire, 2 mois pour un recours devant le tribunal administratif, à compter de la notification du refus (service-public, F17578)." },
      { q: "Faut-il un avocat pour contester un refus ?", a: "Non, l'avocat n'est pas obligatoire devant le tribunal administratif pour ce recours (service-public, F17578)." },
      { q: "Peut-on redéposer après un refus ?", a: "Oui : vous pouvez modifier le projet en tenant compte des motifs de l'arrêté et déposer une nouvelle déclaration préalable." },
    ],
    sources: [{ label: "Service-public : déclaration préalable, décision et recours (F17578)", url: SP("F17578") }],
    related: ["declaration-prealable-travaux", "delai-instruction-declaration-prealable", "travaux-abords-monument-historique-abf", "pieces-declaration-prealable-dp1-dp8", "panneau-affichage-permis-declaration-prealable"],
    updated: "2026-11-23",
  },
  {
    slug: "cerfa-permis-de-construire",
    title: "Cerfa permis de construire : 13406 ou 13409 ?",
    description: "Quel cerfa pour un permis de construire : 13406*17 pour une maison et ses annexes, 13409*17 sinon. Rubriques, pièces PCMI, dossier rempli en ligne 149 €.",
    h1: "Cerfa du permis de construire : lequel choisir et comment le remplir",
    lead: "La demande de permis de construire se fait sur un formulaire cerfa officiel. Il en existe deux principaux : le 13406 pour une maison individuelle et ses annexes, le 13409 pour les autres constructions. Voici comment choisir et ce qu'il faut joindre.",
    works: "extension",
    price: { label: "Dossier de permis de construire", amount: 149 },
    cta: { label: "Préparer ma demande de permis", href: "/verifier/?w=extension&intent=pc" },
    sections: [
      {
        h2: "Quel formulaire choisir ?",
        table: {
          head: ["Projet", "Formulaire"],
          rows: [
            ["Maison individuelle et/ou ses annexes (extension, garage, véranda, abri), avec ou sans démolition", "Cerfa 13406*17"],
            ["Autres constructions (bâtiment agricole, local d'activité, immeuble…), avec ou sans démolition", "Cerfa 13409*17"],
            ["Petits travaux sous les seuils du permis", "Déclaration préalable, cerfa 16702*03"],
          ],
        },
        note: ["Sources : service-public R11637 et R20835 (vérifiées le 12/11/2026), R2028."],
      },
      {
        h2: "Les rubriques du cerfa 13406",
        list: [
          "Identité du demandeur : particulier (nom, prénom, date et lieu de naissance) ou personne morale (dénomination, SIRET, représentant).",
          "Coordonnées et adresse du terrain, avec les références cadastrales.",
          "Le projet : nature des travaux, surfaces de plancher existante et créée, emprise au sol.",
          "Recours à l'architecte, ou déclaration sur l'honneur si la surface de plancher reste sous 150 m² après travaux.",
          "Engagement et signature, puis bordereau des pièces jointes.",
        ],
      },
      {
        h2: "Les pièces à joindre (PCMI)",
        list: [
          "PCMI1 plan de situation, PCMI2 plan de masse, PCMI3 plan en coupe, PCMI4 notice décrivant le terrain et le projet.",
          "PCMI5 plans des façades et des toitures, PCMI6 document graphique d'insertion, PCMI7 et PCMI8 photographies proche et lointaine.",
          "Attestation de prise en compte de la réglementation environnementale lorsqu'elle est exigée, établie par un professionnel.",
        ],
      },
      {
        h2: "Déposer et suivre la demande",
        list: [
          "En ligne (téléservice de la commune ou AD'AU) ou en mairie : 4 dossiers complets sur papier, plus 5 exemplaires supplémentaires des plans de situation, de masse et en coupe.",
          "Délai d'instruction : 2 mois pour une maison individuelle, 3 mois en secteur protégé.",
          "Après l'accord : déclaration d'ouverture de chantier, puis déclaration attestant l'achèvement et la conformité des travaux (cerfa 13408*14).",
        ],
        note: ["Sources : service-public F1986 (vérifiée le 13/02/2026) et R1978."],
      },
      {
        h2: "Le cerfa rempli pour vous",
        p: ["Pour un agrandissement, un garage ou une véranda, Permizy remplit le cerfa 13406*17 champ par champ à partir de votre adresse (parcelles du cadastre, surfaces, zonage du PLU) et génère les pièces PCMI1 à PCMI8. Avant le téléchargement, il vous demande ce qui manque pour que le formulaire ne parte pas incomplet."],
      },
    ],
    faq: [
      { q: "Quel cerfa pour un permis de construire de maison individuelle ?", a: "Le cerfa 13406*17, « Demande de permis de construire pour une maison individuelle et/ou ses annexes » (service-public, R11637)." },
      { q: "Quel cerfa pour un hangar ou un bâtiment qui n'est pas une maison ?", a: "Le cerfa 13409*17, « Demande de permis de construire comprenant ou non des démolitions » (service-public, R20835)." },
      { q: "Combien d'exemplaires du dossier de permis de construire ?", a: "Sur papier : 4 dossiers complets, plus 5 exemplaires supplémentaires des plans de situation, de masse et en coupe. En ligne, un seul envoi (service-public, F1986)." },
    ],
    sources: [{ label: "Service-public : cerfa 13406 (R11637)", url: SP("R11637") }, { label: "Service-public : cerfa 13409 (R20835)", url: SP("R20835") }, { label: "Service-public : permis de construire (F1986)", url: SP("F1986") }, { label: "Service-public : DAACT (R1978)", url: SP("R1978") }],
    related: ["permis-de-construire-maison", "permis-de-construire-extension-garage-veranda", "cerfa-16702-declaration-prealable", "tarifs"],
    updated: "2026-11-24",
  },
  {
    slug: "declaration-prealable-piscine",
    title: "Piscine : déclaration préalable ou permis de construire ?",
    description: "Piscine enterrée ou hors sol : aucune formalité jusqu'à 10 m², déclaration préalable jusqu'à 100 m², permis au-delà ou avec un abri de plus de 1,80 m.",
    h1: "Piscine : faut-il une déclaration préalable ou un permis ?",
    lead: "L'autorisation à demander pour une piscine dépend de la surface du bassin, de la hauteur de sa couverture, de la durée d'installation pour une piscine hors sol et du secteur où se trouve le terrain. Voici les seuils officiels.",
    works: "extension",
    cta: { label: "Vérifier les règles de mon adresse", href: "/verifier/" },
    sections: [
      {
        h2: "Piscine enterrée : les seuils",
        table: {
          head: ["Bassin", "Couverture", "Cas général", "Secteur protégé"],
          rows: [
            ["Jusqu'à 10 m²", "Sans ou avec couverture", "Aucune formalité", "Déclaration préalable"],
            ["De 10 à 100 m²", "Aucune ou jusqu'à 1,80 m de haut", "Déclaration préalable", "Déclaration préalable"],
            ["De 10 à 100 m²", "Plus de 1,80 m de haut", "Permis de construire", "Permis de construire"],
            ["Plus de 100 m²", "Toute", "Permis de construire", "Permis de construire"],
          ],
        },
        note: ["Source : service-public F31404 (vérifié le 31 janvier 2025). Secteur protégé : site patrimonial remarquable, abords d'un monument historique, site classé ou en instance de classement."],
      },
      {
        h2: "Piscine hors sol",
        list: [
          "Installée moins de 3 mois par an (15 jours en secteur protégé) : aucune autorisation d'urbanisme.",
          "Installée plus longtemps : mêmes seuils qu'une piscine enterrée (jusqu'à 10 m² sans formalité hors secteur protégé, déclaration préalable jusqu'à 100 m², permis au-delà ou avec un abri de plus de 1,80 m).",
        ],
        note: ["Source : service-public F31404."],
      },
      {
        h2: "Ce qu'il faut aussi prévoir",
        list: [
          "Le PLU de la commune peut imposer des règles d'implantation ou d'aspect, même sans autorisation : consultez le service urbanisme de la mairie.",
          "La piscine doit être équipée de dispositifs de sécurité contre la noyade (service-public F31404).",
          "Si une autorisation est nécessaire, la taxe d'aménagement s'applique ; la piscine doit aussi être déclarée aux impôts dans les 90 jours suivant la fin des travaux.",
          "Formulaire : cerfa 16702 pour la déclaration préalable, cerfa 13406 pour le permis d'une piscine annexe d'une maison.",
        ],
      },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une autorisation pour une piscine de 10 m² ?", a: "Non, hors secteur protégé : un bassin jusqu'à 10 m² est dispensé de formalité, mais le PLU reste applicable. En secteur protégé, une déclaration préalable est nécessaire (service-public F31404)." },
      { q: "Une piscine de 30 m² demande-t-elle un permis ?", a: "Non : de 10 à 100 m² de bassin, une déclaration préalable suffit, sauf si la couverture dépasse 1,80 m de haut, auquel cas il faut un permis de construire." },
      { q: "Et une piscine hors sol gonflable ?", a: "Aucune autorisation si elle reste installée moins de 3 mois par an (15 jours en secteur protégé). Au-delà, les seuils de surface s'appliquent." },
    ],
    sources: [
      { label: "Service-public : installation ou construction d'une piscine privative (F31404)", url: SP("F31404") },
      { label: "Service-public : taxe d'aménagement (F23263)", url: SP("F23263") },
    ],
    related: ["declaration-prealable-travaux", "abri-de-jardin-declaration-prealable", "travaux-abords-monument-historique-abf", "delai-instruction-declaration-prealable", "taxe-amenagement-calcul"],
    updated: "2026-11-24",
  },
  {
    slug: "abri-de-jardin-declaration-prealable",
    title: "Abri de jardin : déclaration préalable ou permis ?",
    description: "Abri de jardin : sans formalité jusqu'à 5 m², déclaration préalable jusqu'à 20 m², permis au-delà. Secteur protégé, abri accolé, distance de 3 mètres.",
    h1: "Abri de jardin : quelle autorisation demander à la mairie ?",
    lead: "Pour un abri de jardin, tout dépend de sa surface (surface de plancher ou emprise au sol), du fait qu'il soit indépendant ou accolé à la maison et du secteur. Voici les règles publiées par service-public.",
    works: "extension",
    cta: { label: "Vérifier les règles de mon adresse", href: "/verifier/" },
    sections: [
      {
        h2: "Abri indépendant de la maison",
        table: {
          head: ["Surface (plancher ou emprise au sol)", "Cas général", "Secteur protégé"],
          rows: [
            ["Jusqu'à 5 m²", "Aucune formalité", "Déclaration préalable"],
            ["De 5 à 20 m²", "Déclaration préalable", "Déclaration préalable"],
            ["Plus de 20 m²", "Permis de construire", "Permis de construire"],
          ],
        },
        note: ["Source : service-public F662 (vérifié le 21 mars 2025)."],
      },
      {
        h2: "Abri accolé à la maison",
        list: [
          "Accolé sans communiquer avec la maison, même petit : déclaration préalable, car il modifie l'aspect extérieur du bâtiment.",
          "Accolé et communicant, comme une extension : en zone urbaine d'un PLU, déclaration préalable jusqu'à 40 m², permis au-delà ; ailleurs, déclaration préalable jusqu'à 20 m².",
        ],
        note: ["Source : service-public F662. Pour une extension, voir aussi notre guide extension, garage, véranda."],
      },
      {
        h2: "Où l'installer ?",
        p: ["Si le PLU ne prévoit pas de distance particulière, l'abri se construit soit en limite de propriété, soit à 3 mètres minimum de celle-ci (service-public F662). Le PLU, un règlement de lotissement ou de copropriété peuvent fixer d'autres règles : vérifiez-les avant de commander."],
      },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une déclaration préalable pour un abri de jardin de 10 m² ?", a: "Oui : de 5 à 20 m² de surface de plancher ou d'emprise au sol, une déclaration préalable est nécessaire (service-public F662)." },
      { q: "Un abri de jardin de moins de 5 m² est-il libre ?", a: "Hors secteur protégé et s'il est indépendant de la maison, il est dispensé de formalité. En secteur protégé ou accolé à la maison, il faut une déclaration préalable." },
    ],
    sources: [
      { label: "Service-public : autorisation pour un abri de jardin (F662)", url: SP("F662") },
      { label: "Service-public : surface de plancher et emprise au sol (F2868)", url: SP("F2868") },
    ],
    related: ["pergola-carport-declaration-prealable", "permis-de-construire-extension-garage-veranda", "declaration-prealable-travaux", "declaration-prealable-piscine", "taxe-amenagement-calcul"],
    updated: "2026-11-24",
  },
  {
    slug: "pergola-carport-declaration-prealable",
    title: "Pergola, carport : déclaration préalable ou permis ?",
    description: "Pergola, carport ou abri à bois : sans formalité jusqu'à 5 m², déclaration préalable jusqu'à 20 m² (40 m² accolé en zone urbaine), permis au-delà.",
    h1: "Pergola, carport, abri à bois : quelle autorisation ?",
    lead: "Le PLU de votre commune peut traiter une pergola ou un carport comme une construction nouvelle ou comme une extension de la maison. Les seuils ne sont pas les mêmes : renseignez-vous auprès du service urbanisme, puis appliquez le bon tableau.",
    works: "extension",
    cta: { label: "Vérifier les règles de mon adresse", href: "/verifier/" },
    sections: [
      {
        h2: "Construction nouvelle (indépendante)",
        table: {
          head: ["Emprise au sol", "Cas général", "Secteur protégé"],
          rows: [
            ["Jusqu'à 5 m²", "Aucune formalité (déclaration préalable si accolée sans communiquer)", "Déclaration préalable"],
            ["De 5 à 20 m²", "Déclaration préalable", "Déclaration préalable"],
            ["Plus de 20 m²", "Permis de construire", "Permis de construire"],
          ],
        },
        note: ["Source : service-public F36773 (vérifié le 11 avril 2025)."],
      },
      {
        h2: "Extension de la maison",
        table: {
          head: ["Situation", "Déclaration préalable", "Permis de construire"],
          rows: [
            ["Zone urbaine d'un PLU", "Jusqu'à 40 m² d'emprise au sol", "Plus de 40 m²"],
            ["Hors zone urbaine", "Jusqu'à 20 m²", "Plus de 20 m²"],
          ],
        },
        note: ["Source : service-public F36773. Une pergola ou un carport accolé modifie l'aspect extérieur de la maison."],
      },
      {
        h2: "Implantation",
        p: ["Sans règle particulière du PLU, la construction s'implante en limite de propriété ou à 3 mètres minimum de celle-ci (service-public F36773). À Paris, le dossier se dépose uniquement en ligne auprès du Bureau accueil et service à l'usager (BASU)."],
      },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une autorisation pour un carport de 15 m² ?", a: "Oui, une déclaration préalable : de 5 à 20 m² d'emprise au sol en construction nouvelle (service-public F36773)." },
      { q: "Une pergola accolée de 30 m² demande-t-elle un permis ?", a: "En zone urbaine d'un PLU, non : une extension jusqu'à 40 m² relève de la déclaration préalable. Hors zone urbaine, au-delà de 20 m², il faut un permis de construire." },
    ],
    sources: [
      { label: "Service-public : pergola, carport ou abri à bois (F36773)", url: SP("F36773") },
      { label: "Service-public : agrandissement extérieur (F36777)", url: SP("F36777") },
    ],
    related: ["abri-de-jardin-declaration-prealable", "permis-de-construire-extension-garage-veranda", "declaration-prealable-travaux", "taxe-amenagement-calcul"],
    updated: "2026-11-24",
  },
  {
    slug: "cloture-declaration-prealable",
    title: "Clôture et mur de clôture : faut-il une déclaration ?",
    description: "Clôture ou mur de clôture : en principe sans formalité, mais déclaration préalable en secteur protégé, si la commune l'exige ou pour un mur de 2 m et plus.",
    h1: "Clôture et mur de clôture : quand déclarer à la mairie ?",
    lead: "Tout propriétaire peut clôturer son terrain. En principe, aucune formalité d'urbanisme n'est demandée, sauf dans certains secteurs ou si la commune a soumis les clôtures à déclaration. Le PLU et les usages locaux s'appliquent dans tous les cas.",
    works: "extension",
    cta: { label: "Vérifier les règles de mon adresse", href: "/verifier/" },
    sections: [
      {
        h2: "Quand faut-il une déclaration préalable ?",
        list: [
          "Terrain en secteur protégé (abords d'un monument historique, site patrimonial remarquable, site classé).",
          "Terrain dans un secteur délimité par le PLU (par exemple zone naturelle ou forestière, ou espace de libre circulation des animaux sauvages).",
          "Commune ou partie de commune où le conseil municipal a soumis les clôtures à déclaration.",
          "Mur de clôture de 2 mètres de haut ou plus.",
        ],
        note: ["Source : service-public F3131 (vérifié le 5 décembre 2025). Pour connaître ces secteurs, interrogez le service urbanisme de la mairie (à Paris, le BASU)."],
      },
      {
        h2: "Haies et clôtures végétales",
        list: [
          "Plantation de 2 mètres de haut au plus : au moins 0,5 mètre de la limite séparative.",
          "Plantation de plus de 2 mètres : au moins 2 mètres de la limite séparative.",
          "Les distances se mesurent depuis le milieu du tronc ; une haie peut être plantée sur la limite avec l'accord du voisin (elle devient mitoyenne).",
        ],
        note: ["Source : service-public F3131, sauf règlement ou usages locaux différents."],
      },
      {
        h2: "Avant de poser la clôture",
        list: [
          "Faites borner le terrain pour connaître les limites exactes de la propriété.",
          "Respectez le cahier des charges du lotissement ou le règlement de copropriété, s'il en existe un.",
          "En bord de cours d'eau domanial ou du domaine public maritime, des servitudes de passage imposent des distances (9,75 m pour un chemin de halage, 3 m sur le littoral).",
        ],
      },
    ],
    faq: [
      { q: "Faut-il une autorisation pour poser une clôture ?", a: "En principe non. Une déclaration préalable est exigée en secteur protégé, dans certains secteurs du PLU, dans les communes qui l'ont décidé, et pour un mur de clôture de 2 m ou plus (service-public F3131)." },
      { q: "À quelle distance planter une haie ?", a: "0,5 m de la limite pour une haie de 2 m au plus, 2 m de la limite pour une haie plus haute, sauf règles ou usages locaux différents." },
    ],
    sources: [
      { label: "Service-public : règles pour construire ou installer une clôture (F3131)", url: SP("F3131") },
    ],
    related: ["declaration-prealable-travaux", "travaux-abords-monument-historique-abf", "abri-de-jardin-declaration-prealable"],
    updated: "2026-11-24",
  },
  {
    slug: "daact-declaration-achevement-travaux",
    title: "DAACT : déclarer la fin des travaux à la mairie",
    description: "Après une déclaration préalable ou un permis, déposez la DAACT (cerfa 13408) : attestations à joindre, délai de contrôle de 3 ou 5 mois, non-contestation.",
    h1: "DAACT : déclarer l'achèvement et la conformité des travaux",
    lead: "Une fois les travaux autorisés terminés, vous devez informer la mairie par une déclaration attestant l'achèvement et la conformité des travaux (DAACT). Elle ouvre le délai pendant lequel la mairie peut contrôler la construction.",
    works: "extension",
    cta: { label: "Préparer ma déclaration préalable", href: "/verifier/" },
    sections: [
      {
        h2: "Qui doit déposer une DAACT ?",
        p: ["Tout titulaire d'une déclaration préalable, d'un permis de construire ou d'un permis d'aménager, à la fin des travaux. Pour des travaux par tranches prévues dans l'autorisation, une DAACT est déposée à la fin de chaque tranche (service-public F1997)."],
      },
      {
        h2: "Le formulaire et les attestations",
        list: [
          "Formulaire : cerfa 13408, rempli par le titulaire ou par l'architecte s'il a dirigé les travaux.",
          "Attestation RE2020 ou RT2012 pour une construction ou une extension de bâtiment ; aucune pour une rénovation énergétique d'un bâtiment existant.",
          "Selon le projet : attestation d'accessibilité, attestation acoustique, attestation parasismique ou paracyclonique, attestation liée au retrait-gonflement des argiles en zone exposée.",
        ],
        note: ["Source : service-public F1997 (vérifié le 7 juillet 2026). Les zones à risque se vérifient sur Géorisques."],
      },
      {
        h2: "Le délai de contrôle",
        table: {
          head: ["Situation", "Délai pour contester la conformité"],
          rows: [
            ["Cas général", "3 mois après réception de la DAACT"],
            ["Monument historique inscrit ou site patrimonial remarquable", "5 mois"],
            ["Secteur couvert par un plan de prévention des risques", "5 mois"],
          ],
        },
        note: ["Sans réponse de la mairie dans ce délai, les travaux sont considérés comme achevés et conformes. Une attestation de non-contestation peut être demandée à la mairie (à Paris, au BASU, délivrée sous 15 jours)."],
      },
      {
        h2: "En cas de non-conformité",
        p: ["La mairie peut mettre le titulaire en demeure, par lettre recommandée, de réaliser les travaux nécessaires ou de déposer un permis modificatif. Si la régularisation est impossible, elle peut imposer la démolition (service-public F1997)."],
      },
    ],
    faq: [
      { q: "Faut-il une DAACT après une déclaration préalable ?", a: "Oui : la DAACT est due à la fin des travaux autorisés par une déclaration préalable, un permis de construire ou un permis d'aménager (service-public F1997)." },
      { q: "Combien de temps la mairie a-t-elle pour contester ?", a: "3 mois après réception de la DAACT dans le cas général, 5 mois pour un monument historique inscrit, un site patrimonial remarquable ou un secteur couvert par un plan de prévention des risques." },
    ],
    sources: [
      { label: "Service-public : DAACT (F1997)", url: SP("F1997") },
      { label: "Service-public : durée de validité d'une autorisation (F2082)", url: SP("F2082") },
    ],
    related: ["declaration-prealable-travaux", "delai-instruction-declaration-prealable", "cerfa-16702-declaration-prealable", "permis-de-construire-maison", "panneau-affichage-permis-declaration-prealable"],
    updated: "2026-11-24",
  },
  {
    slug: "porte-entree-alu-pvc-couleur-declaration-prealable",
    title: "Porte d'entrée : alu ou PVC, couleur, autorisation",
    description: "Alu, PVC, bois, vitrée ou pleine, quelle couleur : bien choisir sa porte d'entrée et savoir quand une déclaration préalable est obligatoire. Dossier dès 49 €.",
    h1: "Porte d'entrée : bien choisir le matériau et la couleur (et l'autorisation)",
    lead: "Alu ou PVC, vitrée ou pleine, gris anthracite ou couleur bois : avant de commander une porte d'entrée, vérifiez deux choses. Ce que dit la fiche technique sur l'isolation, et ce que votre commune autorise en façade, car changer de matériau ou de couleur demande une déclaration préalable.",
    works: "menuiserie",
    price: { label: "Dossier de déclaration préalable", amount: 49 },
    cta: { label: "Vérifier les règles de mon adresse", href: "/verifier/?w=menuiserie" },
    sections: [
      {
        h2: "Faut-il une autorisation pour changer sa porte d'entrée ?",
        table: {
          head: ["Projet", "Formalité"],
          rows: [
            ["Remplacement à l'identique (même matériau, même couleur, même forme)", "Aucune autorisation d'urbanisme"],
            ["Nouveau matériau, nouvelle couleur, nouvelle forme ou nouveau vitrage visible", "Déclaration préalable : les travaux modifient l'aspect extérieur"],
            ["Maison en secteur protégé (abords d'un monument historique, site patrimonial remarquable)", "Déclaration préalable, avec avis de l'architecte des Bâtiments de France"],
          ],
        },
        note: ["Source : service-public F36762 (vérifié le 10 novembre 2026). Le dossier comprend au minimum le plan de situation et le plan des façades modifiées, avec les photos et la notice utiles."],
      },
      {
        h2: "La couleur : ce que votre commune peut imposer",
        list: [
          "Le plan local d'urbanisme (PLU) peut fixer des règles de matériaux, de couleurs et d'aspect, parfois avec un nuancier communal.",
          "En lotissement, le cahier des charges ou le règlement du lotissement peut aussi les encadrer ; en copropriété, le règlement de copropriété.",
          "En secteur protégé, l'architecte des Bâtiments de France donne son avis sur la teinte et le matériau.",
          "Vérifiez ces documents avant de commander : une porte non conforme peut faire l'objet d'une opposition de la mairie.",
        ],
        note: ["Source : service-public F36762."],
      },
      {
        h2: "Alu, PVC, bois ou mixte : comment comparer pour le froid",
        p: [
          "Le matériau seul ne dit pas si une porte isole bien : c'est la porte complète (ouvrant, dormant, vitrage, joints) qui compte, ainsi que la qualité de la pose. Pour comparer des modèles, demandez dans chaque devis le coefficient de transmission thermique de la porte, noté Ud et exprimé en W/m².K : plus il est bas, plus la porte limite les pertes de chaleur.",
          "Comparez des portes de même dimension et de même configuration (pleine ou vitrée) : le vitrage et la taille changent la valeur.",
        ],
      },
      {
        h2: "Vitrée ou pleine ?",
        list: [
          "Une porte vitrée apporte de la lumière dans l'entrée ; comparez son coefficient Ud avec celui de la version pleine du même modèle.",
          "Pour l'intimité, un verre dépoli ou imprimé masque la vue sans supprimer la lumière.",
          "Pour la sécurité, demandez au fabricant le type de vitrage et le niveau de résistance à l'effraction annoncé.",
          "Un vitrage nouveau ou agrandi modifie la façade : il entre dans la déclaration préalable si l'aspect change.",
        ],
      },
      {
        h2: "Aides et conseils gratuits",
        p: ["Pour les aides à la rénovation énergétique (MaPrimeRénov', éco-PTZ, TVA à taux réduit) et leurs conditions, un conseiller France Rénov' vous renseigne gratuitement au 0 808 800 700 (service gratuit + coût d'un appel), d'après service-public F36762. Les conditions évoluent : vérifiez-les avant de signer un devis."],
      },
      DP_DELAIS,
    ],
    faq: [
      { q: "Faut-il une déclaration préalable pour changer la couleur de sa porte d'entrée ?", a: "Oui : changer la couleur modifie l'aspect extérieur de la maison, ce qui demande une déclaration préalable. Un remplacement à l'identique n'en demande pas (service-public F36762)." },
      { q: "Une porte en aluminium isole-t-elle moins bien qu'une porte en PVC ?", a: "Le matériau ne suffit pas à le dire : comparez le coefficient Ud de chaque porte complète, indiqué dans la fiche technique ou le devis. Plus il est bas, plus la porte isole." },
      { q: "Puis-je choisir n'importe quelle couleur ?", a: "Non, pas toujours : le PLU, le règlement de lotissement ou l'architecte des Bâtiments de France en secteur protégé peuvent imposer des teintes. Vérifiez avant de commander." },
    ],
    sources: [
      { label: "Service-public : changer une fenêtre, un volet ou une porte (F36762)", url: SP("F36762") },
      { label: "Service-public : déclaration préalable (F17578)", url: SP("F17578") },
    ],
    related: ["declaration-prealable-fenetres-portes-volets", "travaux-abords-monument-historique-abf", "pieces-declaration-prealable-dp1-dp8", "declaration-prealable-isolation-exterieure"],
    updated: "2026-11-30",
  },
  {
    slug: "panneau-affichage-permis-declaration-prealable",
    title: "Panneau d'affichage du permis ou de la DP : règles",
    description: "Panneau d'au moins 80 cm, mentions obligatoires, affichage dès la notification et pendant tout le chantier, recours des voisins : ce que dit service-public.",
    h1: "Panneau d'affichage : afficher son permis ou sa déclaration préalable",
    lead: "Dès que votre permis de construire ou votre déclaration préalable est accordé, même tacitement, vous devez l'afficher sur le terrain. Ce panneau fait courir le délai de recours des voisins : bien l'installer, c'est sécuriser votre projet.",
    works: "extension",
    cta: { label: "Préparer ma déclaration préalable", href: "/verifier/" },
    sections: [
      {
        h2: "Quand et combien de temps afficher ?",
        list: [
          "Dès la notification de l'arrêté ou de la décision de non-opposition, y compris pour une autorisation tacite.",
          "Sans interruption et pendant toute la durée des travaux.",
          "Pour des travaux courts : au moins 2 mois sans interruption, même si le chantier dure moins longtemps.",
        ],
        note: ["Source : service-public F1988 (vérifié le 25 février 2026) ; code de l'urbanisme, article R*424-15."],
      },
      {
        h2: "Le panneau : taille et emplacement",
        list: [
          "Panneau rectangulaire d'au moins 80 centimètres de longueur et de largeur.",
          "Installé sur le terrain, sur la façade ou sur la clôture.",
          "Contenu bien lisible depuis la voie publique ou les espaces ouverts au public.",
        ],
      },
      {
        h2: "Les mentions obligatoires",
        list: [
          "Le nom du bénéficiaire (ou la raison ou dénomination sociale d'une société).",
          "Le nom de l'architecte auteur du projet, s'il y en a un.",
          "La date de délivrance et le numéro de l'autorisation.",
          "La nature du projet et la superficie du terrain.",
          "L'adresse de la mairie où le dossier peut être consulté.",
          "La surface de plancher autorisée et la hauteur des constructions par rapport au terrain naturel, en mètres (sauf autorisation tacite).",
          "La mention « Droit de recours » : délai de recours contentieux de deux mois à compter du premier jour d'une période continue de deux mois d'affichage (article R. 600-2 du code de l'urbanisme), et obligation de notifier tout recours au bénéficiaire et à l'auteur de la décision dans les quinze jours francs (article R. 600-1).",
        ],
        note: ["Liste pour une construction nouvelle ou une modification ; des mentions différentes s'appliquent à un lotissement, un camping ou une démolition (service-public F1988, articles A424-15 à A424-19)."],
      },
      {
        h2: "Pourquoi c'est important : le délai de recours des voisins",
        table: {
          head: ["Situation", "Délai pour contester l'autorisation"],
          rows: [
            ["Panneau affiché correctement", "1 mois devant le maire ou le préfet, 2 mois devant le juge administratif, à partir du 1er jour d'affichage"],
            ["Pas d'affichage", "6 mois à partir de l'achèvement des travaux"],
          ],
        },
        note: ["L'absence d'affichage ne rend pas le projet illégal, mais laisse le délai de recours ouvert plus longtemps (service-public F1988)."],
      },
      {
        h2: "Prouver l'affichage",
        p: ["En cas de litige, c'est au bénéficiaire de prouver la date de début de l'affichage, sa continuité pendant les travaux et la lisibilité du panneau. La preuve se fait par tous moyens : photos datées, témoignages de personnes sans lien avec vous, ou constat d'un commissaire de justice."],
      },
    ],
    faq: [
      { q: "Quand faut-il mettre le panneau de permis de construire ?", a: "Dès la notification de l'autorisation (ou dès qu'elle est acquise tacitement), et pendant toute la durée des travaux, au moins 2 mois sans interruption (service-public F1988)." },
      { q: "Quelle taille doit faire le panneau ?", a: "Un rectangle d'au moins 80 cm de longueur et de largeur, lisible depuis la voie publique." },
      { q: "Le panneau est-il obligatoire pour une déclaration préalable ?", a: "Oui : l'obligation d'affichage vise aussi la décision de non-opposition à une déclaration préalable (service-public F1988)." },
    ],
    sources: [
      { label: "Service-public : affichage de l'autorisation d'urbanisme (F1988)", url: SP("F1988") },
    ],
    related: ["declaration-prealable-travaux", "refus-declaration-prealable", "daact-declaration-achevement-travaux", "permis-de-construire-maison"],
    updated: "2026-12-03",
  },
  {
    slug: "taxe-amenagement-calcul",
    title: "Taxe d'aménagement : calcul, montant 2026, déclaration",
    description: "Taxe d'aménagement 2026 : 892 € le m² (1 011 € en Île-de-France), abattement de 50 %, piscine, abri, panneaux au sol, déclaration sous 90 jours.",
    h1: "Taxe d'aménagement : qui paie, combien et quand ?",
    lead: "Une extension, un abri de jardin, une véranda ou une piscine autorisés par un permis ou une déclaration préalable peuvent déclencher la taxe d'aménagement. Voici comment elle se calcule et quand la déclarer, d'après service-public.",
    works: "extension",
    cta: { label: "Vérifier les règles de mon adresse", href: "/verifier/" },
    sections: [
      {
        h2: "Quels travaux sont taxés ?",
        list: [
          "Construction, reconstruction ou agrandissement d'un bâtiment (maison, extension, garage clos).",
          "Abri de jardin et véranda close et couverte : taxables.",
          "Pergola, tonnelle, terrasse : non taxables, car ni closes ni couvertes.",
          "Certaines installations : piscine, places de stationnement extérieures, panneaux photovoltaïques fixés au sol, éolienne.",
          "Construction de 5 m² ou moins : exonérée.",
        ],
        note: ["Source : service-public F23263 (vérifié le 1er janvier 2026). La commune peut aussi exonérer les abris de jardin de 20 m² ou moins : renseignez-vous en mairie."],
      },
      {
        h2: "La formule de calcul",
        p: [
          "Hors Île-de-France : surface taxable × valeur forfaitaire × taux communal (ou intercommunal), plus surface taxable × valeur forfaitaire × taux départemental. En Île-de-France s'ajoute une part régionale.",
          "Exemple donné par service-public (hors Île-de-France) : 50 m² × 892 € × 3 % = 1 338 € pour la commune, plus 50 m² × 892 € × 2,5 % = 1 115 € pour le département, soit 2 453 €.",
        ],
        table: {
          head: ["Élément", "Valeur 2026"],
          rows: [
            ["Valeur forfaitaire par m² (hors Île-de-France)", "892 €"],
            ["Valeur forfaitaire par m² (Île-de-France)", "1 011 €"],
            ["Abattement résidence principale", "50 % sur les 100 premiers m² (avec ses annexes)"],
            ["Taux communal ou intercommunal", "de 1 % à 5 %, jusqu'à 20 % dans certains secteurs"],
            ["Taux départemental", "2,5 % au maximum"],
            ["Taux régional (Île-de-France)", "1 % au maximum"],
          ],
        },
      },
      {
        h2: "Piscine, stationnement, panneaux solaires",
        table: {
          head: ["Installation", "Valeur forfaitaire 2026"],
          rows: [
            ["Piscine", "251 € par m²"],
            ["Panneaux photovoltaïques fixés au sol", "10 € par m² de panneau (les panneaux thermiques ne sont pas taxés)"],
            ["Place de stationnement extérieure", "de 2 928 € à 5 857 € par emplacement, selon la collectivité"],
          ],
        },
        note: ["Ces valeurs sont multipliées par les taux de la commune et du département. Les panneaux posés sur le toit ne créent pas de surface taxable."],
      },
      {
        h2: "Déclarer et payer",
        list: [
          "Déclaration dans les 90 jours suivant l'achèvement des travaux, sur impots.gouv.fr (espace sécurisé, « Gérer mes biens immobiliers »), pour les projets de moins de 3 000 m² de surface de plancher autorisés depuis le 21 février 2026 (5 000 m² pour les autorisations antérieures, déposées depuis le 1er septembre 2022).",
          "Moins de 1 500 € : une seule demande de paiement, à partir de 90 jours après l'achèvement.",
          "Plus de 1 500 € : deux parts égales, la seconde 6 mois après la première.",
          "Pour estimer le montant : simulateur officiel des taxes d'urbanisme sur impots.gouv.fr.",
        ],
        note: ["Source : service-public F23263. Les règles d'Île-de-France et des grands projets diffèrent : consultez la fiche officielle."],
      },
    ],
    faq: [
      { q: "Un abri de jardin est-il soumis à la taxe d'aménagement ?", a: "Oui s'il fait plus de 5 m², car il est clos et couvert ; certaines communes exonèrent les abris de 20 m² ou moins (service-public F23263)." },
      { q: "Une pergola ou une terrasse est-elle taxée ?", a: "Non : ni close ni couverte, elle ne crée pas de surface taxable (service-public F23263)." },
      { q: "Quand déclarer la taxe d'aménagement ?", a: "Dans les 90 jours suivant l'achèvement des travaux, sur impots.gouv.fr, rubrique « Gérer mes biens immobiliers », pour la plupart des projets de particuliers." },
    ],
    sources: [
      { label: "Service-public : taxe d'aménagement (F23263)", url: SP("F23263") },
      { label: "impots.gouv.fr : simulateur des taxes d'urbanisme", url: "https://www.impots.gouv.fr/simulateur-des-taxes-urbanisme" },
    ],
    related: ["permis-de-construire-extension-garage-veranda", "abri-de-jardin-declaration-prealable", "declaration-prealable-piscine", "permis-de-construire-maison", "certificat-urbanisme"],
    updated: "2026-12-03",
  },
  {
    slug: "certificat-urbanisme",
    title: "Certificat d'urbanisme : demande, délai, durée de validité",
    description: "Certificat d'urbanisme d'information ou opérationnel : gratuit, réponse en 1 ou 2 mois, valable 18 mois, prolongeable 1 an. Ce n'est pas une autorisation.",
    h1: "Certificat d'urbanisme : à quoi il sert et comment l'obtenir",
    lead: "Avant d'acheter un terrain ou de lancer un projet, le certificat d'urbanisme vous dit quelles règles s'appliquent et, si vous le demandez, si votre opération est réalisable. Il est gratuit, mais ce n'est pas une autorisation : pour construire, il faudra ensuite une déclaration préalable ou un permis.",
    works: "extension",
    cta: { label: "Vérifier les règles de mon adresse", href: "/verifier/" },
    sections: [
      {
        h2: "Deux types de certificat",
        table: {
          head: ["Type", "Pour qui", "Ce qu'il indique", "Délai de la mairie"],
          rows: [
            ["Certificat d'information", "Vous n'avez pas encore de projet précis", "Règles d'urbanisme du terrain, servitudes, droit de préemption, taxes et contributions, sites et sols pollués", "1 mois"],
            ["Certificat opérationnel", "Vous avez un projet", "En plus : si l'opération est réalisable (implantation approximative, destination, équipements publics existants ou prévus)", "2 mois"],
          ],
        },
        note: ["Source : service-public F1633 (vérifié le 2 juillet 2025). Le certificat d'urbanisme n'est pas une autorisation d'urbanisme et n'est pas obligatoire ; il est recommandé avant d'acheter un terrain ou de construire."],
      },
      {
        h2: "Faire la demande",
        list: [
          "Qui : le propriétaire ou toute personne intéressée (futur acheteur, notaire, constructeur…). La mairie n'en informe pas le propriétaire.",
          "Formulaire : « Demande de certificat d'urbanisme » (service-public R1970), avec un plan de situation ; pour le certificat opérationnel, une note décrivant l'opération et, s'il y a des bâtiments, un plan du terrain.",
          "Exemplaires : 2 pour un certificat d'information, 4 pour un certificat opérationnel (un de plus aux abords d'un monument historique, deux de plus en cœur de parc national).",
          "Dépôt : en ligne si la commune a un téléservice, sinon en mairie ou par lettre recommandée avec avis de réception (à Paris, au BASU).",
          "Coût : gratuit.",
        ],
      },
      {
        h2: "Sans réponse de la mairie",
        p: ["Passé le délai d'un ou deux mois, vous obtenez un certificat tacite. Il garantit seulement trois choses : les règles d'urbanisme applicables, les limitations administratives au droit de propriété et la liste des taxes et contributions. La mairie doit tout de même répondre par écrit, même en retard."],
      },
      {
        h2: "18 mois de stabilité, prolongeables",
        list: [
          "Le certificat est valable 18 mois à compter de sa délivrance.",
          "Une déclaration préalable ou un permis déposé pendant ces 18 mois est examiné selon les règles en vigueur à la date du certificat, et le taux des taxes ne peut pas augmenter.",
          "Prolongation d'1 an possible si les règles, les servitudes et les taxes n'ont pas changé : demande sur papier libre, en 2 exemplaires, avec le certificat joint, au moins 2 mois avant la fin de validité.",
          "Sans réponse écrite dans les 2 mois suivant la réception de la demande, la prolongation est acquise.",
        ],
        note: ["Source : service-public F1633 ; code de l'urbanisme, articles L410-1 et R*410-1 et suivants."],
      },
    ],
    faq: [
      { q: "Le certificat d'urbanisme vaut-il autorisation de construire ?", a: "Non. Il renseigne sur les règles du terrain ou sur la faisabilité d'un projet ; les travaux demandent ensuite une déclaration préalable ou un permis de construire (service-public F1633)." },
      { q: "Combien de temps est valable un certificat d'urbanisme ?", a: "18 mois à compter de sa délivrance, prolongeable d'1 an si les règles, servitudes et taxes n'ont pas changé, sur demande au moins 2 mois avant la fin de validité." },
      { q: "Combien coûte un certificat d'urbanisme ?", a: "Rien : la demande est gratuite, qu'il s'agisse d'un certificat d'information ou opérationnel." },
    ],
    sources: [
      { label: "Service-public : certificat d'urbanisme (F1633)", url: SP("F1633") },
      { label: "Service-public : demande de certificat d'urbanisme (R1970)", url: SP("R1970") },
    ],
    related: ["permis-de-construire-maison", "declaration-prealable-travaux", "taxe-amenagement-calcul", "travaux-abords-monument-historique-abf"],
    updated: "2026-12-14",
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** grappes thématiques : un guide pilier et ses guides frères (fil d'Ariane, navigation, page Guides) */
export interface GuideCluster {
  id: string;
  label: string;
  pillar: string;
  slugs: string[];
}
export const CLUSTERS: GuideCluster[] = [
  {
    id: "declaration-prealable",
    label: "Déclaration préalable",
    pillar: "declaration-prealable-travaux",
    slugs: ["declaration-prealable-travaux", "pieces-declaration-prealable-dp1-dp8", "cerfa-16702-declaration-prealable", "delai-instruction-declaration-prealable", "refus-declaration-prealable", "travaux-abords-monument-historique-abf", "panneau-affichage-permis-declaration-prealable", "daact-declaration-achevement-travaux"],
  },
  {
    id: "solaire",
    label: "Panneaux solaires",
    pillar: "declaration-prealable-panneaux-solaires",
    slugs: ["declaration-prealable-panneaux-solaires", "declaration-prealable-ombriere-panneaux-au-sol", "panneaux-solaires-agricoles-hangar", "raccordement-enedis-consuel-panneaux-solaires"],
  },
  {
    id: "renovation",
    label: "Rénovation et façades",
    pillar: "declaration-prealable-pompe-a-chaleur",
    slugs: ["declaration-prealable-pompe-a-chaleur", "declaration-prealable-isolation-exterieure", "declaration-prealable-fenetres-portes-volets", "porte-entree-alu-pvc-couleur-declaration-prealable", "declaration-prealable-fenetre-de-toit"],
  },
  {
    id: "construire",
    label: "Agrandir et construire",
    pillar: "permis-de-construire-maison",
    slugs: ["permis-de-construire-maison", "cerfa-permis-de-construire", "permis-de-construire-extension-garage-veranda", "abri-de-jardin-declaration-prealable", "pergola-carport-declaration-prealable", "declaration-prealable-piscine", "cloture-declaration-prealable", "taxe-amenagement-calcul", "certificat-urbanisme"],
  },
];
export const clusterOf = (slug: string) => CLUSTERS.find((c) => c.slugs.includes(slug));
