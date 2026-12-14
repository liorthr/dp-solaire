# Journal SEO

Chaque session : date, actions, pages, tests, déploiement, mesures, hypothèses, prochaines actions. Le plus récent en haut.

## Session 7 : 14/12/2026 (vidéos YouTube, certificat d'urbanisme)
**Audit différentiel** : crawl 54 pages en 200, 0 orpheline ; seul title > 65 car. : `/verifier/` (accepté). Audience 03-14/12 (Supabase) : 56 pages vues, dont 12 depuis facebook.com (04/12, avec 3 verdicts et 1 préparation de dossier), 1 depuis google.com (08/12, première visite organique mesurée) ; 1 lead « maison neuve » (09/12) ; 1 partage. YouTube : 28 Shorts, la plus vue à 1 150 vues ; flux RSS des 15 dernières relu le 14/12. Search Console : non disponible.

**Actions**
- 13 Shorts récents intégrés au guide du même sujet (fenêtre de toit, hangar neuf, affichage en mairie, pièce DP1, zones du PLU, ITE et ABF, Enedis/Consuel, raccordement par puissance, PAC au sol, PAC en copropriété, prolongation du CU, véranda de 50 m², cerfa 16702*03) : 18 vidéos au total, 18 entrées vidéo dans le sitemap. Les Shorts antérieurs au 08/12 hors des 5 déjà intégrés ne sont pas repris (description non lisible : YouTube bloque la lecture automatisée).
- Page `/videos/` : vidéos par thème, chacune avec un lien vers son guide (maillage interne) ; lien dans le pied de page et le sitemap.
- Nouveau guide « Certificat d'urbanisme » (service-public F1633, vérifié le 02/07/2025) : deux types, délais 1 et 2 mois, certificat tacite, validité 18 mois, prolongation 1 an. Grappe « Agrandir et construire » ; liens depuis 3 guides. llms.txt : 26 guides.
- Environnement : conteneur renouvelé ; `.env.production.local` reconstitué (clé Supabase vérifiée contre le site en ligne, liens Stripe Goodleft).

**Tests** : tsc, eslint, 125 unitaires, 34 E2E (1 échec intermittent sur mobile, réussi à la relance). **Déploiement** : bloqué, connexion Hostinger à renouveler ; build prêt.
**Prochaine session** : déployer et vérifier ; guide « travaux en copropriété » (2 Shorts sur le sujet) ; descriptions YouTube avec lien vers le guide ; Search Console.

## 08/12/2026 : vidéos YouTube dans les guides
- Chaîne https://www.youtube.com/@Permizy (14 Shorts publiés du 01 au 08/12, ≈ 4 400 vues au total d'après le flux RSS le 08/12). Les 5 plus vues sont intégrées au guide du même sujet : fenêtre et vues sur le voisin (1 150 vues), DP/PC/CU (979), architecte et extension (843), hangar agricole solaire (443), maison neuve (328).
- Lecteur en façade (aucune requête à YouTube avant le clic, puis youtube-nocookie), VideoObject (embedUrl, thumbnailUrl), 5 entrées vidéo dans le sitemap, lien de la chaîne dans `SOCIAL` (sameAs, pied de page, « Suivez Permizy »), paragraphe « Vidéos YouTube » dans les mentions légales.
- Tests : tsc, eslint, 125 unitaires, 34 E2E. Déploiement vérifié en ligne (5 pages, sitemap).
- Suite : Short « panneau blanc » (189 vues) → guide panneau d'affichage ; ajouter permizy.com/guide correspondant dans la description de chaque vidéo YouTube (lien retour) ; transcriptions des vidéos à fournir.

## Session 6 : 03/12/2026 (indexation, villes, guides de fin de chantier)
**Audit différentiel** : crawl 42 pages en 200, 0 orpheline, 0 lien cassé ; seul title > 65 car. : `/verifier/` (accepté). Audience 29/11-02/12 (Supabase) : 12 pages vues, dont 1 depuis facebook.com (mobile, 30/11), 0 depuis un moteur de recherche, 0 vérification, 0 dossier. Search Console : non disponible. Lighthouse : non refait (pages modifiées construites sur les mêmes gabarits).

**Actions**
- SEO local : 10 nouvelles pages ville (Rennes, Reims, Toulon, Saint-Étienne, Le Havre, Grenoble, Dijon, Angers, Nîmes, Aix-en-Provence), données officielles relevées le 03/12 (Annuaire de l'administration, Géoportail de l'Urbanisme) ; les 10 premières villes rafraîchies (ex. PLUi de Lyon du 27/11/2026). Pages moins répétitives : explication du PLUi sourcée (code de l'urbanisme, art. L153-1), lien entre villes couvertes par le même PLUi (Marseille, Aix-en-Provence), bloc « autres villes » (maillage entre les 20 pages). Title court pour les noms longs (≤ 60 car.).
- 2 nouveaux guides sourcés : « Panneau d'affichage du permis ou de la DP » (service-public F1988, vérifié le 25/02/2026) et « Taxe d'aménagement : calcul, montant 2026, déclaration » (F23263, vérifié le 01/01/2026 ; valeurs 892 € / 1 011 €, piscine 251 €, panneaux au sol 10 €, déclaration sous 90 jours ; règles d'Île-de-France non détaillées faute de texte vérifié). Liens réciproques depuis 8 guides et les pages ville. llms.txt : 25 guides.
- Indexation : clé IndexNow publiée (`public/<clé>.txt`) et script `scripts/indexnow.py` (Bing, Yandex…) ; **envoi non fait** : les serveurs IndexNow sont bloqués depuis la session cloud, à lancer depuis un autre poste (`python3 -I scripts/indexnow.py`).

**Tests** : tsc, eslint, 124 unitaires, 34 E2E (build sans cloud). **Déploiement** : en ligne et vérifié ; crawl 54 pages 200, 0 orpheline ; sitemap 52 URL.
**Prochaine session** : envoyer IndexNow, soumettre le sitemap dans Search Console et lire les premières données ; URL des comptes sociaux (B17) ; vidéo PAC (B16) ; checklist PDF (B06).

## Session 5 : 30/11/2026 (réseaux sociaux, porte d'entrée)
**Contexte** : l'utilisateur signale une audience qui démarre sur Facebook et TikTok, et une chaîne YouTube à venir. Audience site 27-28/11 : 0 page vue (mesure vérifiée fonctionnelle par une visite test supprimée). Search Console : non disponible. Les URL des comptes sociaux n'ont pas été fournies ; une recherche web n'a trouvé aucune page publique Permizy.

**Actions**
- Nouveau guide « Porte d'entrée : alu ou PVC, couleur, autorisation » (idée issue des questions d'un groupe Facebook, sans reprendre de publication) : partie urbanisme sourcée service-public F36762 ; aucune valeur réglementaire d'isolation publiée (Q37 À_VÉRIFIER, fiche du ministère inaccessible). Ajouté à la grappe « Rénovation et façades », lié depuis le guide fenêtres. llms.txt : 23 guides.
- Boutons de partage sur chaque guide (Facebook, WhatsApp, LinkedIn, email) : simples liens, aucun script ni traceur tiers ; clics mesurés (événement `share`, migration 0007).
- Comptes sociaux : configuration `SOCIAL` étendue à Facebook, TikTok, YouTube, Instagram (sameAs, pied de page, « Suivez Permizy » sous les guides) ; rien n'est affiché tant que les URL ne sont pas renseignées.
- Mesure : requête « visites par réseau social » (site d'origine ou `?utm_source=`) dans `seo/analytics-queries.sql` ; correction d'un libellé de clic de l'accueil qui était refusé par la base.

**Tests** : tsc, eslint, 124 unitaires, 34 E2E. **Déploiement** : bloqué, connecteur Hostinger à reconnecter ; archive prête.
**Prochaine session** : URL des comptes sociaux, déploiement, vidéo PAC (B16) pour YouTube/TikTok.

## Session 4 : 24/11/2026 (lead maison neuve, prix, articles, local, maillage)
**Demande** : lead « maison neuve » revendable à un architecte, métadonnées « à partir de 49 € », nouveaux articles, SEO local, maillage interne + liens Facebook.

**Actions**
- Lead maison neuve : formulaire dans `/verifier/` (choix « maison neuve » du parcours permis) et carte « Maison neuve, mise en relation » sur l'accueil. Case de consentement obligatoire indiquant la transmission à un architecte partenaire ; texte du consentement stocké avec la demande. Table `leads` (migration 0006, insertion seule, aucune lecture publique), événement `lead`. Section « Mise en relation avec un architecte partenaire » dans les mentions légales (base légale, destinataires, possible rémunération, 12 mois, retrait). Requêtes d'exploitation dans `seo/analytics-queries.sql`. Test en ligne réussi (lead fictif reçu puis supprimé).
- Prix dans les métadonnées : title par défaut « … dès 49 € », descriptions de l'accueil, de l'OG, de /guides/, /verifier/, /a-propos/ et de 12 guides (dès 49 € pour les DP, 149 € pour les permis, « à partir de 49 € » quand c'est mixte).
- 5 nouveaux guides sourcés service-public : piscine (F31404), abri de jardin (F662), pergola/carport (F36773), clôture (F3131), DAACT (F1997). Les cartes « Bientôt » de l'accueil renvoient vers ces guides. llms.txt régénéré (22 guides).
- SEO local : 10 pages `/declaration-prealable/<ville>/` (Paris, Marseille, Lyon, Toulouse, Nice, Nantes, Montpellier, Strasbourg, Bordeaux, Lille). Données officielles datées : mairie (Annuaire de l'administration), PLU ou PLUi en vigueur avec lien vers le Géoportail de l'Urbanisme, présence d'un PSMV ; dépôt via le BASU pour Paris. Script `scripts/local-data.py` pour rafraîchir. Aucune agence ni aucun avis inventés.
- Maillage : 4 grappes thématiques (`CLUSTERS`), fil d'Ariane avec le pilier, bloc « Dans le même thème » sur chaque guide, page Guides groupée par thème et par ville, pied de page par thème, liens des villes depuis le pilier DP. Liens Facebook : emplacement prêt (`SOCIAL` dans `src/lib/seo/site.ts`, sameAs), **URL non fournie, donc non publiée**.

**Tests** : tsc, eslint, 124 unitaires, 32 E2E (build sans cloud). **Déploiement** : en ligne et vérifié ; crawl 41 pages 200, 0 orpheline.
**Prochaine session** : URL Facebook, données Search Console, vidéo PAC (B16), checklist PDF (B06).

## Session 3 : 24/11/2026
**Données** : premières volumétries mesurées (Google Keyword Planner, France, fournies par l'utilisateur) : « permis de construire » 10 k – 100 k/mois ; « demande de permis de construire », « cerfa permis de construire », « déclaration de travaux (mairie) », « demande de travaux », « autorisation de travaux », « déclaration préalable de travaux » 1 k – 10 k ; « permis de construire en ligne » et variantes 100 – 1 k. Enregistrées dans `seo/SEO_KEYWORDS.csv`. Audience 20-24/11 : 37 pages vues, 0 depuis un moteur de recherche. Lighthouse guides : 97-100.

**Actions**
- Pilier permis (`/permis-de-construire-maison/`) recentré sur « permis de construire » (title, H1, description), section « Déposer son permis de construire en ligne », délais et dossier incomplet, DOC, validité, DAACT ; sources F1986 (13/02/2026), R11637 et R20835 (12/11/2026).
- Nouveau guide `/cerfa-permis-de-construire/` (13406*17 / 13409*17, rubriques, pièces PCMI, dépôt).
- Pilier DP : vocabulaire courant (« déclaration de travaux », « demande de travaux », « autorisation de travaux ») dans le title, une section et la FAQ.
- Parcours « Demande de permis de construire » : option dans « Je veux » de l'accueil, carte dans « Vos travaux », question « Quel est votre projet ? » (agrandissement → parcours complet ; maison neuve → information sourcée et guide ; bâtiment agricole → inscription professionnelle) ; les guides du permis ouvrent ce parcours.
- Accueil ordinateur : la liste « Je veux » ne dépasse plus de sa carte (vérifié à 1440, 1024 et 390 px) ; accroche ramenée sur 3 lignes, formulaire visible sans défiler.
- `scripts/gen-llms.py` régénère `public/llms.txt` (17 guides).

**Tests** : 120 unitaires ; 32 E2E dont 7 nouveaux (`e2e/permis.spec.ts`) ; test en ligne n° 6 (parcours permis payé 149 €) ajouté.

## 24/11/2026 : option « pack raccordement Enedis + Consuel » (39 € TTC)
- Stripe (mode test) : produit « Pack raccordement Enedis + Consuel » 39 € ; liens de paiement : DP solaire 49 € avec l'option (article optionnel « Ajouter »), agricole 239 € avec l'option, pack seul 39 € (achat après coup). Variables `NEXT_PUBLIC_STRIPE_LINK_DP_PV`, `NEXT_PUBLIC_STRIPE_LINK_AGRI` (nouveau lien), `NEXT_PUBLIC_STRIPE_LINK_RAC`.
- Base : colonne `payments.options` (migration 0005). Webhook : montant → formule et options (49, 88, 149, 239, 278, 39 €), lecture du montant en euros d'origine en cas de conversion de devise ; test qui vérifie la cohérence des prix affichés et du webhook.
- Application : génération du pack réservée aux acheteurs de l'option (calculs et contrôles gratuits) ; offre à 39 € dans l'étape Raccordement ; mention de l'option dans l'encart de paiement (y compris avant que le dossier soit prêt) ; page Tarifs et llms.txt.
- Tests en ligne : particulier avec option (88 € enregistrés, pack généré) ✅ ; professionnel achetant le pack seul (39 €) ✅ ; agricole (option annoncée, 239 €) ✅ ; guide et pages publiques ✅. Comptes de test, photos et événements d'audience supprimés.
- À suivre : taux de prise de l'option (événements `pay_click` libellés `rac`, `paid` libellés `dossier-rac` / `rac`).

## 24/11/2026 : mise en ligne de la session 2 et tests du parcours client en production
- **Déploiement** de la session 2 (commit 11dbb79), puis du correctif e0d53ab ; crawl : 25 pages en 200, 0 orpheline.
- **Tests de bout en bout sur permizy.com** (`e2e/live.spec.ts`, ignoré par défaut ; `LIVE_PASSWORD=… E2E_BASE_URL=https://permizy.com npx playwright test e2e/live.spec.ts`) :
  1. Particulier : accueil → verdict → inscription → dossier → photomontage → cerfa complété → paiement Stripe (carte de test) → PDF + ZIP → email mairie (.eml) → « J'ai déposé » → suivi → reconnexion sur un autre appareil : ✅ ordinateur et mobile.
  2. Professionnel : inscription → dossier client solaire → pack raccordement/Consuel → paywall 49 € : ✅
  3. Agricole : carte de l'accueil → inscription pro → EARL → paywall 239 € : ✅
  4. Guide SEO : encart adresse → vérification → verdict : ✅ ordinateur et mobile.
  5. 11 pages publiques : 200, H1, aucune erreur JavaScript : ✅ ordinateur et mobile.
- **Bug corrigé** : sur mobile, l'indicateur « Sauvegardé en ligne » était masqué ; il est désormais visible (version courte « ✓ Sauvegardé »).
- Vérifié : paiements enregistrés par le webhook (49 € DP), dossiers et photos synchronisés ; un dossier fermé avant la fin de la synchronisation est bien envoyé à la connexion suivante.
- Mesure d'audience : tous les événements de l'entonnoir ont été reçus (inscriptions, dossiers, clics paiement, paiements) ; remarque : `verify_start` n'est émis que si les travaux sont choisis dans `/verifier/` (pas depuis l'accueil ou un guide, qui fournissent déjà les travaux).
- Nettoyage : 8 comptes de test, leurs dossiers, paiements et 26 photos supprimés ; événements d'audience des tests supprimés (fenêtre du 24/11 à partir de 10 h 05 UTC environ).
- Reste : 1 photo orpheline (compte de test supprimé le 16/11) à retirer avec un accès administrateur au stockage.

## Session 2 : 23-24/11/2026
**Audit différentiel** : 23 pages en 200, 0 orpheline, 0 lien cassé ; seul title > 65 car. : `/verifier/` (67, accepté). Audience (Supabase, 20 au 23/11) : 34 pages vues, quasi toutes en accès direct (tests et vérifications internes probables), 1 venue de tiktok.com, 0 événement de conversion : volume trop faible pour conclure. Search Console : export non reçu.

**Actions**
- B03 : encart « Et chez vous, que dit la règle ? » dans les guides (`src/components/seo/GuideQuickCheck.tsx`) : adresse (BAN) → `/verifier/?w=…` avec l'adresse reprise (saute l'étape adresse) ; choix des travaux sur les guides génériques ; événement `guide_cta`. Le guide agricole garde son parcours professionnel.
- B04 : pilier `/permis-de-construire-maison/` (seuils, cerfa 13406/13409, pièces PCMI, architecte 150 m² / 800 m² agricole, délai 2 mois / 3 mois, exemplaires, taxe d'aménagement) ; maillage depuis l'extension et le pilier DP.
- B05 : guide `/refus-declaration-prealable/` relu sur service-public F17578 (vérifiée le 22/10/2026) : décisions possibles, retrait 3 mois, recours gracieux 1 mois, hiérarchique (commune sans PLU), contentieux 2 mois, Rapo auprès du préfet de région si avis défavorable de l'ABF, Télérecours citoyens.
- B13 : `public/llms.txt` (description factuelle, tarifs, liste des 16 guides) + test qui échoue si un guide y manque.
- B10 : infographies verticales pour mobile (`*-mobile.svg`, servies par `<picture>` sous 640 px).

**Tests** : 119 unitaires, 21 E2E + 4 nouveaux (`e2e/seo.spec.ts`), tsc, eslint.
**Déploiement** : effectué le 24/11/2026 (voir entrée ci-dessus).

**Prochaine session** : déployer puis vérifier en ligne (crawl + Lighthouse : surveiller le poids du JavaScript ajouté par l'autocomplétion sur les guides) ; B06 checklist PDF ; B07 exemples visuels DP1/DP2/DP4/DP6 ; vidéo « Pompe à chaleur / climatisation » ; lecture de l'audience.

## Session 1 bis : 20/11/2026 (déblocages)
**Décisions de l'utilisateur** : export Search Console fourni par l'utilisateur ; outil d'audience gratuit au choix ; identité de l'éditeur communiquée ; voix off naturelle et gratuite.

**Actions**
- Mesure d'audience sans cookie dans Supabase : table `analytics_events` (migration `supabase/migrations/0004_analytics.sql`), insertion seule pour les visiteurs, aucune lecture publique, liste d'événements fermée, chemins sans paramètres, aucune IP ni identifiant, respect de Do Not Track / GPC. Événements : pageview, guide_cta, verify_start, verify_verdict, verify_prepare, signup, project_created, pay_click, paid. Requêtes de suivi : `seo/analytics-queries.sql`. Testé en ligne (2 pages vues reçues puis supprimées) ; insertion d'un chemin contenant une adresse refusée par la base ; lecture anonyme vide.
- Pages `/mentions-legales/` et `/a-propos/` (éditeur, SIREN, TVA, siège, hébergeurs, données, mesure d'audience), liens dans le pied de page, Organization enrichie (TVA, adresse, date de création), sitemap.
- Pipeline vidéo `scripts/video/make-video.mjs` (scènes HTML → Playwright, voix edge-tts « fr-FR-RemyMultilingualNeural », FFmpeg 16:9 et 9:16, WebVTT, miniature) ; première vidéo « Les pièces DP1 à DP8 » (85 s, 1,6 Mo) intégrée au guide des pièces : lecteur sans préchargement, sous-titres, transcription HTML, VideoObject, sitemap vidéo.

**Tests** : tsc, eslint, 118 unitaires, 21 E2E. **Déploiement** : en ligne et vérifié (mp4 video/mp4, vtt text/vtt, pages 200).

**À compléter** : dénomination sociale exacte et capital social (mentions légales), adresse email de contact.

## Session 1 : 20/11/2026 (mise en place)
**Contexte** : propriété Search Console validée par DNS (TXT `google-site-verification`, à ne pas supprimer). Avant cette session : 13 guides, sitemap, robots, JSON-LD, redirection www, Lighthouse 98-100.

**Actions**
- Système SEO persistant : `CLAUDE.md` (déclencheur), `seo/` (plan, audit, backlog, mots-clés, calendrier, KPI, charte, sources), crawler réutilisable `scripts/seo-crawl.py`.
- `/verifier/` : premier écran rendu au build (H1, choix des travaux en liens) + section serveur « Comment fonctionne la vérification gratuite » avec liens vers 8 guides : 11 → 247 mots, 0 → 1 H1. H1 du parcours aligné.
- Nouveau pilier `/declaration-prealable-travaux/` (1 012 mots, tableau des travaux, dépôt, étapes, FAQ, 4 sources officielles) ; lien « pilier » ajouté dans 8 guides.
- 2 infographies SVG originales : `public/guides/etapes-declaration-prealable.svg` (pilier), `public/guides/seuils-extension-dp-permis.svg` (guide extension), avec alt, légende, lazy loading, dimensions.
- Métadonnées : description par défaut 167 → 157 car. ; description propre aux CGU ; suffixe « | Permizy » seulement s'il tient (titles longs).

**Tests** : tsc, eslint, 117 tests unitaires, 21 E2E (build sans cloud), 0 erreur console sur `/verifier/`, rendu mobile vérifié (iPhone 13).
**Déploiement** : Hostinger, archive statique ; vérifié en ligne par crawl (20 pages 200 puis 21, 0 orpheline).
**Mesures** : Lighthouse avant/après dans `seo/SEO_KPI.md`. Search Console et audience : non disponibles.

**Hypothèses à vérifier** : le pilier captera « déclaration préalable de travaux » sans cannibaliser l'accueil (« … en ligne ») → contrôler dans Search Console (requêtes par page) dans 4 semaines.

**Prochaine session** : B03 (encart adresse dans les guides), B04 (pilier permis de construire), B05 (refus / recours) ; si l'accès est donné : B01 (Search Console) et B02 (mesure des conversions).
