-- clics sur les boutons de partage des guides (libellé : réseau)
alter table public.analytics_events drop constraint analytics_events_event_check;
alter table public.analytics_events add constraint analytics_events_event_check check (event in ('pageview','verify_start','verify_verdict','verify_prepare','signup','project_created','pay_click','paid','guide_cta','lead','share'));
