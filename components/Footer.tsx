import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { nav, site } from "@/lib/data";
export default function Footer() {
  return (
    <footer className="mt-28 border-t border-sand-300">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div><p className="font-display text-2xl font-semibold">{site.name}</p><p className="text-sm text-ink-500">{site.title}</p></div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-700">{nav.map((n) => (<li key={n.href}><Link className="hover:text-apricot-600" href={n.href}>{n.label}</Link></li>))}</ul>
        <div className="flex gap-3">
          {[[Mail, `mailto:${site.email}`, "Email"], [Linkedin, site.linkedin, "LinkedIn"], [Github, site.github, "GitHub"]].map(([Icon, href, label]) => {
            const I = Icon as typeof Mail; return (<a key={label as string} href={href as string} aria-label={label as string} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-sand-300 transition hover:bg-apricot-400/30"><I size={17} /></a>);
          })}
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-ink-500">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
