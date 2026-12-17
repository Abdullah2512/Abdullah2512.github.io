import type { Metadata } from "next";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/data";
export const metadata: Metadata = { title: "Contact", description: "Get in touch with Abdullah Khan about AI products, agents and full-stack projects." };
export default function Contact() {
  const links = [[Mail, site.email, `mailto:${site.email}`], [Phone, site.phone, `tel:${site.phone.replace(/\s/g, "")}`], [Linkedin, "LinkedIn", site.linkedin], [Github, "GitHub", site.github]] as const;
  return (
    <div className="wrap pt-36">
      <Reveal><h1 className="h-display max-w-3xl text-5xl md:text-7xl">Have an idea? Let&apos;s engineer it.</h1></Reveal>
      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <Reveal><ContactForm /></Reveal>
        <Reveal delay={0.1}><ul className="space-y-4">{links.map(([I, label, href]) => (
          <li key={label}><a href={href} className="flex items-center gap-4 rounded-2xl bg-cream-50 p-5 ring-1 ring-sand-300 transition hover:ring-apricot-500"><I size={20} className="text-apricot-600" /><span>{label}</span></a></li>))}</ul></Reveal>
      </div>
    </div>
  );
}
