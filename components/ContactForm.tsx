"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/data";
export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const field = "mt-2 w-full rounded-2xl bg-cream-50 px-4 py-3 ring-1 ring-sand-300 transition focus:ring-2 focus:ring-apricot-500 outline-none";
  return (
    <form onSubmit={(e) => { e.preventDefault(); const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${f.name}`)}&body=${encodeURIComponent(body)}`; setSent(true); }} className="space-y-5">
      <label className="block text-sm">Your name<input required className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
      <label className="block text-sm">Your email<input required type="email" className={field} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
      <label className="block text-sm">What are you building?<textarea required rows={5} className={field} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
      <button className="btn btn-solid" type="submit">Open email draft <Send size={15} /></button>
      {sent && <p role="status" className="text-sm text-ink-700">Your email app should open with the message filled in. If not, write to {site.email}.</p>}
    </form>
  );
}
