import Link from "next/link";
export default function NotFound() { return (<div className="wrap pt-44 text-center"><h1 className="h-display text-6xl">Page not found</h1><p className="mt-4 text-ink-700">That page does not exist. Head back to the home page.</p><Link href="/" className="btn btn-solid mt-8">Go home</Link></div>); }
