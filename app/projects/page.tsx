import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";
export const metadata: Metadata = { title: "Projects", description: "AI platforms, multi-agent systems and full-stack products built by Abdullah Khan." };
export default function Projects() {
  return (
    <div className="wrap pt-36">
      <Reveal><h1 className="h-display text-5xl md:text-7xl">Projects</h1><p className="mt-5 max-w-xl text-lg text-ink-700">Multi-agent platforms, AI products and full-stack apps, built for real clients and real users.</p></Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}</div>
    </div>
  );
}
