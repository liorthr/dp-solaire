-- Requêtes de suivi (à exécuter via l'outil SQL Supabase, projet permizy). Données sans cookie ni identifiant :
-- on compte des événements, pas des personnes.

-- 1. Pages vues par page, 28 derniers jours
select path, count(*) as vues from analytics_events
where event = 'pageview' and at > now() - interval '28 days'
group by path order by vues desc limit 30;

-- 2. Entonnoir de conversion, 28 derniers jours
select event, count(*) from analytics_events
where at > now() - interval '28 days' and event <> 'pageview'
group by event order by array_position(array['guide_cta','verify_start','verify_verdict','verify_prepare','signup','project_created','pay_click','paid'], event);

-- 3. Sites référents (Google, Bing, ChatGPT, réseaux…)
select coalesce(ref, '(direct ou inconnu)') as referent, count(*) from analytics_events
where event = 'pageview' and at > now() - interval '28 days'
group by 1 order by 2 desc limit 20;

-- 4. Guides qui déclenchent des vérifications (clics sur l'appel à l'action)
select label as guide, count(*) from analytics_events
where event = 'guide_cta' and at > now() - interval '28 days'
group by 1 order by 2 desc;

-- 5. Mobile / ordinateur
select device, count(*) from analytics_events where event = 'pageview' and at > now() - interval '28 days' group by 1;

-- Demandes de mise en relation (maison neuve → architecte partenaire), à lire avec la clé de service uniquement
select created_at, full_name, email, phone, postcode, city, surface_m2, land, timing, status
from public.leads order by created_at desc;
-- Après transmission au partenaire : update public.leads set status = 'transmis' where id = <id>;
-- Purge à 12 mois : delete from public.leads where created_at < now() - interval '12 months';

-- Visites venues des réseaux sociaux (site d'origine ou lien ?utm_source=facebook|tiktok|youtube), par jour
select (at at time zone 'Europe/Paris')::date jour,
  case when coalesce(source,'') ilike '%facebook%' or ref ~ '(^|\.)(facebook\.com|fb\.me|fb\.com)$' then 'Facebook'
       when coalesce(source,'') ilike '%tiktok%' or ref ~ '(^|\.)tiktok\.com$' then 'TikTok'
       when coalesce(source,'') ilike '%youtube%' or ref ~ '(^|\.)(youtube\.com|youtu\.be)$' then 'YouTube'
       when ref ~ '(^|\.)(google|bing|qwant|duckduckgo|ecosia)\.' then 'Moteur de recherche'
       when ref is null and source is null then 'Accès direct'
       else 'Autre' end canal,
  count(*) pages_vues
from public.analytics_events where event = 'pageview'
group by 1, 2 order by 1 desc, 3 desc;
-- Partages depuis les guides
select label reseau, count(*) from public.analytics_events where event = 'share' group by 1 order by 2 desc;
