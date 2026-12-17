import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { skills, site } from "@/lib/data";
export const metadata: Metadata = { title: "About", description: "Background, skills and education of Abdullah Khan, a Full Stack AI Engineer." };
export default function About() {
  return (
    <div className="wrap pt-36">
      <Reveal><h1 className="h-display max-w-3xl text-5xl md:text-7xl">Building AI that ships to production.</h1></Reveal>
      <Reveal delay={0.1} className="mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-ink-700">
          <p>{site.summary}</p>
          <p>I work across React, Next.js, TypeScript, Python, FastAPI, Django, Node.js, NestJS and Express.js. I build end-to-end AI applications with LLMs, RAG, vector search, LangChain and LangGraph, and automate business workflows with AI agents.</p>
          <p>I deploy on AWS and Azure using Docker and CI/CD pipelines, and I take ownership of features from design through deployment.</p>
        </div>
        <aside className="h-fit rounded-3xl bg-cream-50 p-6 ring-1 ring-sand-300">
          <h2 className="font-display text-xl font-semibold">Education</h2>
          <p className="mt-3 font-medium">BS Computer Science</p>
          <p className="text-sm text-ink-700">National University of Modern Languages (NUML), Islamabad</p>
          <p className="mt-2 text-sm text-ink-500">CGPA 3.37</p>
        </aside>
      </Reveal>
      <h2 className="h-display mt-24 text-3xl md:text-4xl">Skills</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {Object.entries(skills).map(([k, v], i) => (
          <Reveal key={k} delay={(i % 2) * 0.08}><section className="h-full rounded-3xl bg-cream-50 p-6 ring-1 ring-sand-300">
            <h3 className="font-display text-xl font-semibold">{k}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{v.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </section></Reveal>
        ))}
      </div>
    </div>
  );
}
