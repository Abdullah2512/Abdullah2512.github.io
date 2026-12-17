"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { site, projects, skills, experience } from "@/lib/data";

const run = (cmd: string): string[] | "clear" => {
  switch (cmd.trim().toLowerCase()) {
    case "": return [];
    case "help": return ["Commands: whoami, skills, projects, experience, contact, clear"];
    case "whoami": return [site.name, site.title, site.summary];
    case "skills": return Object.entries(skills).map(([k, v]) => `${k}: ${v.slice(0, 5).join(", ")}…`);
    case "projects": return projects.map((p) => `${p.name} - ${p.kind}`);
    case "experience": return experience.slice(0, 2).map((e) => `${e.company} (${e.period})`);
    case "contact": return [site.email, site.phone];
    case "clear": return "clear";
    default: return [`Command not found: ${cmd}. Type "help" to see what works.`];
  }
};

function Terminal() {
  const [lines, setLines] = useState<string[]>(["Welcome. Type \"help\" to see commands."]);
  const [v, setV] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [lines]);
  return (
    <div className="rounded-3xl bg-ink-900 p-5 font-mono text-sm text-cream-100 shadow-2xl" onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement)?.focus()}>
      <div className="mb-3 flex gap-1.5" aria-hidden>{["#E88F4F", "#E8D5B7", "#F3E7D3"].map((c) => <i key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</div>
      <div className="h-64 overflow-y-auto pr-2" role="log" aria-live="polite">
        {lines.map((l, i) => <p key={i} className={l.startsWith(">") ? "text-apricot-400" : "text-cream-200"}>{l}</p>)}
        <div ref={end} />
      </div>
      <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); const r = run(v); setLines(r === "clear" ? [] : [...lines, `> ${v}`, ...r]); setV(""); }}>
        <label htmlFor="cmd" className="text-apricot-400">&gt;</label>
        <input id="cmd" value={v} onChange={(e) => setV(e.target.value)} autoComplete="off" spellCheck={false} className="flex-1 bg-transparent outline-none placeholder:text-cream-200/40" placeholder="whoami" />
      </form>
    </div>
  );
}

function Progression() {
  const [w, setW] = useState(60), [reps, setReps] = useState(8), [rec, setRec] = useState(7);
  const target = 8;
  let next = w, msg = "Hold the weight and aim for one more rep.";
  if (rec <= 3) { next = w * 0.9; msg = "Low recovery: deload by about 10%."; }
  else if (reps >= target + 2 && rec >= 6) { next = w * 1.05; msg = "Strong set and good recovery: add about 5%."; }
  else if (reps < target - 1) { msg = "Missed the rep target: hold the weight until it is cleared."; }
  next = Math.round(next / 2.5) * 2.5;
  const row = (label: string, val: number, set: (n: number) => void, min: number, max: number, step = 1) => (
    <label className="block"><span className="flex justify-between text-sm"><span>{label}</span><b>{val}</b></span>
      <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(+e.target.value)} className="mt-2 w-full accent-[#C06A2B]" /></label>
  );
  return (
    <div className="rounded-3xl bg-cream-50 p-6 ring-1 ring-sand-300">
      <div className="space-y-5">{row("Last working weight (kg)", w, setW, 20, 200, 2.5)}{row("Reps completed (target 8)", reps, setReps, 1, 15)}{row("Recovery score (1-10)", rec, setRec, 1, 10)}</div>
      <motion.div key={`${next}-${msg}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl bg-sand-300/50 p-5">
        <p className="text-sm text-ink-500">Next session target</p>
        <p className="font-display text-4xl font-semibold text-apricot-600">{next} kg × {target} reps</p>
        <p className="mt-2 text-sm text-ink-700">{msg}</p>
      </motion.div>
    </div>
  );
}

export default function Playground() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section><h2 className="mb-1 font-display text-2xl font-semibold">Ask the terminal</h2><p className="mb-4 text-ink-700">A tiny command line that knows my background.</p><Terminal /></section>
      <section><h2 className="mb-1 font-display text-2xl font-semibold">Progression engine demo</h2><p className="mb-4 text-ink-700">A simplified version of the rule-based idea behind FitForge AI. Move the sliders to see the next target change.</p><Progression /></section>
    </div>
  );
}
