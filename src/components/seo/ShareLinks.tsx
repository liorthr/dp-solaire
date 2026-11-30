// Boutons de partage sans script tiers ni traceur : de simples liens, rien n'est chargé depuis les réseaux sociaux.
import { abs, SOCIAL } from "@/lib/seo/site";

export function ShareLinks({ path, title }: { path: string; title: string }) {
  const url = encodeURIComponent(abs(path));
  const text = encodeURIComponent(title);
  const links = [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${text}%20${url}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { label: "Email", href: `mailto:?subject=${text}&body=${url}` },
  ];
  return (
    <div className="mt-10 rounded-3xl bg-white p-5 text-sm" data-testid="share">
      <p className="font-bold">Ce guide peut aider un proche ? Partagez-le</p>
      <p className="mt-2 flex flex-wrap gap-2">
        {links.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener nofollow" className="rounded-full border border-line px-4 py-2 font-semibold hover:border-brand-600" data-track={`share:${l.label}`}>
            {l.label}
          </a>
        ))}
      </p>
      {SOCIAL.length > 0 && (
        <p className="mt-3 text-muted">
          Suivez Permizy :{" "}
          {SOCIAL.map((x, i) => (
            <span key={x.url}>
              {i > 0 && " · "}
              <a href={x.url} target="_blank" rel="me noopener" className="text-brand-700 underline">{x.label}</a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
