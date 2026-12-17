"use client";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";
import { useRef } from "react";

const line = (t: string, i: number, cls = "") => (
  <span className="block overflow-hidden pb-1"><motion.span className={`block ${cls}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.15 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}>{t}</motion.span></span>
);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const d = (k: number) => ({ x: useTransform(sx, (v) => v * k), y: useTransform(sy, (v) => v * k) });
  const far = d(10), mid = d(22), near = d(38);
  return (
    <section ref={ref} onMouseMove={(e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}
      className="relative overflow-hidden bg-gradient-to-b from-sand-300/60 via-cream-100 to-cream-100 pb-20 pt-32">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: textY }}>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-5 text-sm text-ink-500">Abdullah Khan, Full Stack AI Engineer</motion.p>
          <h1 className="h-display text-[clamp(2.8rem,7.5vw,5.8rem)]">
            {line("I build", 0)}{line("I engineer", 1, "italic text-apricot-600")}{line("I innovate.", 2)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }} className="mt-6 max-w-md text-lg leading-relaxed text-ink-700">
            I build AI agents, RAG systems and production web apps for clients in the UK, US, UAE, Saudi Arabia and Australia.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.7 }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-solid">See my projects <ArrowRight size={16} /></Link>
            <Link href="/contact" className="btn btn-soft">Contact me <Send size={15} /></Link>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: scrollY }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.3 }}
          className="relative mx-auto aspect-[5/4] w-full max-w-[580px]" aria-hidden>
          <motion.div style={far} className="absolute inset-0">
            <div className="absolute inset-x-[2%] bottom-[4%] h-[22%] rounded-[50%] bg-sand-300 shadow-[0_30px_60px_-20px_rgba(192,106,43,.35)]" />
            <div className="absolute bottom-[26%] left-[6%] flex h-[42%] items-end gap-[1.5%]">
              {[48, 70, 88, 100, 94, 80, 62, 50, 36].map((h, i) => (<span key={i} className="w-[14px] rounded-t-sm bg-sand-400/70" style={{ height: `${h}%` }} />))}
            </div>
            <div className="absolute right-[5%] top-[6%] h-[58%] w-[46%] rounded-2xl bg-cream-50 shadow-xl ring-1 ring-sand-300">
              <div className="absolute left-1/2 top-1/2 aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sand-300 p-[5%]">
                <div className="grid h-full w-full place-items-center rounded-full" style={{ background: "repeating-linear-gradient(90deg,#E88F4F 0 4px,#C06A2B 4px 8px)" }}>
                  <div className="flex gap-3">{[0, 1, 2].map((i) => (<motion.span key={i} className="h-3.5 w-3.5 rounded-full bg-cream-50 shadow-[0_0_18px_6px_rgba(255,250,242,.8)]" animate={{ opacity: [1, 0.35, 1] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }} />))}</div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div style={mid} className="absolute left-[8%] top-[28%] w-[36%]">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="-rotate-6">
              <div className="aspect-[1.5/1] rounded-lg bg-ink-700 p-[7%] shadow-lg"><div className="h-full rounded bg-apricot-600/80 p-2 font-mono text-[9px] leading-tight text-cream-50">{"> build()"}<br />{"> ship()"}</div></div>
              <div className="mx-[-6%] h-2.5 rounded-b-xl bg-apricot-400 shadow-md" />
            </motion.div>
          </motion.div>
          <motion.div style={near} className="absolute bottom-[14%] left-[42%] h-[27%] w-[21%]">
            <div className="h-full w-full rounded-b-[28%] rounded-t-md shadow-xl" style={{ background: "repeating-linear-gradient(90deg,#E88F4F 0 5px,#D17A3A 5px 10px)" }} />
            <div className="absolute -left-[18%] top-[18%] h-[40%] w-[26%] rounded-l-full border-4 border-apricot-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
