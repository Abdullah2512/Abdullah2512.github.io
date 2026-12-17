import type { Metadata } from "next";
import Timeline from "@/components/Timeline";
import Reveal from "@/components/Reveal";
export const metadata: Metadata = { title: "Experience", description: "Professional experience of Abdullah Khan across Synexus Soft Tech, Ayez Software House and more." };
export default function Experience() {
  return (
    <div className="wrap pt-36">
      <Reveal><h1 className="h-display text-5xl md:text-7xl">Experience</h1><p className="mt-5 max-w-xl text-lg text-ink-700">Where I have shipped production software, newest first.</p></Reveal>
      <div className="mt-16"><Timeline /></div>
    </div>
  );
}
