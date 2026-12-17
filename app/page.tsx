import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { projects, skills, site } from "@/lib/data";

const stats = [["3+", "years building production apps"], ["5", "client regions: UK, US, UAE, Saudi Arabia, Australia"], ["8", "specialist agents in one HR platform"]];
const stack = ["React", "Next.js", "TypeScript", "Python", "FastAPI", "NestJS", "LangGraph", "Pinecone", "PostgreSQL", "AWS", "Azure", "Docker"];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap mt-24 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <h2 className="h-display text-4xl md:text-5xl">Engineer first, product thinker always.</h2>
          <p className="mt-6 max-w-lg leading-relaxed text-ink-700">{site.summary} I own features from design through deployment.</p>
          <Link href="/about" className="btn btn-soft mt-8">More about me <ArrowRight size={16} /></Link>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="flex flex-wrap gap-2.5">{stack.map((s) => <li key={s} className="rounded-2xl bg-cream-50 px-4 py-3 text-sm font-medium ring-1 ring-sand-300 transition hover:-translate-y-1 hover:ring-apricot-500">{s}</li>)}</ul>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">{stats.map(([n, l]) => <div key={n}><dt className="font-display text-5xl font-semibold text-apricot-600">{n}</dt><dd className="mt-1 text-sm text-ink-700">{l}</dd></div>)}</dl>
        </Reveal>
      </section>
      <section className="wrap mt-28">
        <Reveal className="mb-10 flex items-end justify-between gap-4"><h2 className="h-display text-4xl md:text-5xl">Selected work</h2><Link href="/projects" className="btn btn-soft">All projects <ArrowRight size={16} /></Link></Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.slice(0, 3).map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}</div>
      </section>
      <section className="wrap mt-28">
        <Reveal className="rounded-[2.5rem] bg-gradient-to-br from-sand-300 to-apricot-400/70 p-10 text-center md:p-16">
          <h2 className="h-display mx-auto max-w-2xl text-4xl md:text-5xl">Have an idea? Let&apos;s engineer it.</h2>
          <p className="mx-auto mt-4 max-w-md text-ink-700">Tell me what you are building and I will reply with how I would approach it.</p>
          <Link href="/contact" className="btn btn-solid mt-8">Start a conversation <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </>
  );
}
