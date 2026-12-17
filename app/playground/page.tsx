import type { Metadata } from "next";
import Playground from "@/components/Playground";
import Reveal from "@/components/Reveal";
export const metadata: Metadata = { title: "Playground", description: "Interactive demos: a command-line about me and a workout progression engine." };
export default function Page() {
  return (
    <div className="wrap pt-36">
      <Reveal><h1 className="h-display text-5xl md:text-7xl">Playground</h1><p className="mt-5 max-w-xl text-lg text-ink-700">Two small things to click, type and break.</p></Reveal>
      <div className="mt-14"><Playground /></div>
    </div>
  );
}
