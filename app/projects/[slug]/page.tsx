import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: p.name, description: p.summary } : {};
}
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length];
  const projectUrl = "url" in p && typeof p.url === "string" ? p.url : undefined;
  return (
    <article className="pt-32">
      <div className="wrap">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-ink-700 hover:text-apricot-600"><ArrowLeft size={15} /> All projects</Link>
        <h1 className="h-display mt-6 text-5xl md:text-7xl">{p.name}</h1>
        <p className="mt-3 text-xl text-apricot-600">{p.kind}</p>
      </div>
      <div className="wrap mt-10"><div className="relative aspect-[21/9] overflow-hidden rounded-[2rem]" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}>
        <span className="absolute -bottom-16 left-6 font-display text-[18rem] font-bold leading-none text-cream-50/60" aria-hidden>{p.name[0]}</span></div></div>
      <div className="wrap mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold">Overview</h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-700">{p.summary}</p>
          {projectUrl && (
      <a
        href={projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex rounded-full bg-apricot-500 px-7 py-3 font-semibold text-white transition hover:bg-apricot-600"
      >
        Visit Live Website ↗
     </a>
)}
          <h2 className="mt-10 font-display text-2xl font-semibold">What I built</h2>
          <ul className="mt-3 list-disc space-y-3 pl-5 leading-relaxed text-ink-700 marker:text-apricot-500">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </Reveal>
        <Reveal delay={0.1}><aside className="rounded-3xl bg-cream-50 p-6 ring-1 ring-sand-300">
          <h2 className="font-display text-xl font-semibold">Tech stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
        </aside></Reveal>
      </div>
      <div className="wrap mt-20"><Link href={`/projects/${next.slug}`} className="group flex items-center justify-between rounded-3xl bg-sand-300/50 p-8 transition hover:bg-sand-300">
        <span><span className="text-sm text-ink-500">Next project</span><span className="block font-display text-3xl font-semibold">{next.name}</span></span>
        <ArrowRight className="transition group-hover:translate-x-2" /></Link></div>
    </article>
  );
}
