"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/data";
export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <div className="wrap flex items-center justify-between">
        <nav aria-label="Primary" className="flex items-center gap-1 rounded-full bg-cream-50/90 p-1.5 shadow-sm ring-1 ring-sand-300 backdrop-blur">
          <Link href="/" aria-label="Home" className="grid h-10 w-10 place-items-center rounded-full bg-sand-300/70 font-display text-lg font-bold text-apricot-600">AK</Link>
          <ul className="hidden items-center md:flex">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${active(n.href) ? "bg-ink-900 text-cream-50" : "text-ink-700 hover:text-apricot-600"}`}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href="/Abdullah_Khan_Resume.pdf" target="_blank" rel="noreferrer" className="hidden rounded-full bg-cream-50/90 px-6 py-3 text-xs font-medium tracking-widest text-ink-900 ring-1 ring-sand-300 backdrop-blur transition hover:ring-apricot-500 sm:block">RESUME</a>
          <a href={`mailto:${site.email}`} aria-label="Email Abdullah" className="grid h-11 w-11 place-items-center rounded-full bg-cream-50/90 ring-1 ring-sand-300 backdrop-blur transition hover:ring-apricot-500"><Mail size={18} /></a>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-full bg-cream-50/90 ring-1 ring-sand-300 md:hidden">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {open && (
        <div className="wrap mt-2 md:hidden"><ul className="rounded-3xl bg-cream-50 p-3 shadow-lg ring-1 ring-sand-300">
          {nav.map((n) => (<li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-ink-900 hover:bg-cream-200">{n.label}</Link></li>))}
        </ul></div>
      )}
    </header>
  );
}
