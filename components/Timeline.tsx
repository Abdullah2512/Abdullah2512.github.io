"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <div ref={ref} className="relative pl-8 md:pl-12">
      <div className="absolute bottom-0 left-[7px] top-0 w-px bg-sand-300 md:left-[11px]" />
      <motion.div style={{ scaleY: h }} className="absolute bottom-0 left-[6px] top-0 w-[3px] origin-top rounded bg-apricot-500 md:left-[10px]" />
      <ol className="space-y-12">
        {experience.map((e, i) => (
          <motion.li key={e.company} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative">
            <span className={`absolute -left-[33px] top-2 h-4 w-4 rounded-full ring-4 ring-cream-100 md:-left-[49px] ${i < 2 ? "bg-apricot-500" : "bg-sand-400"}`} />
            <p className="text-sm text-ink-500">{e.period}</p>
            <h3 className="font-display text-2xl font-semibold md:text-3xl">{e.company}</h3>
            {e.role && <p className="text-apricot-600">{e.role}</p>}
            {e.points.length > 0 && (<ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-ink-700 marker:text-apricot-500">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>)}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
