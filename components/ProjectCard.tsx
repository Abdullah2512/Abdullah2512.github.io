
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import Image from "next/image";

export default function ProjectCard({
  p,
  index = 0,
}: {
  p: Project;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <Link
        href={`/projects/${p.slug}`}
        className="block overflow-hidden rounded-3xl bg-cream-50 ring-1 ring-sand-300 transition-shadow hover:shadow-xl"
      >
        {/* Project Image */}
        <div
          className="relative aspect-[16/10] overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
          }}
        >
          <Image
            src={p.image}
            alt={`${p.name} project preview`}
            fill
            priority={index < 2}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Project Link Icon */}
          <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream-50 transition group-hover:bg-ink-900 group-hover:text-cream-50">
            <ArrowUpRight size={18} />
          </span>
        </div>

        {/* Project Details */}
        <div className="p-6">
          <h3 className="font-display text-2xl font-semibold">
            {p.name}
          </h3>

          <p className="mt-1 text-sm text-ink-500">
            {p.kind}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ink-700">
            {p.summary}
          </p>

          {/* Technology Stack */}
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {p.stack.slice(0, 4).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </motion.article>
  );
}
