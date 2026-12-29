import { Flame, Instagram, MapPin } from "lucide-react";
import { cafe } from "@/data/cafe";

export default function HeroSection() {
  return (
    <header className="space-y-5 pt-6 text-center">
      {/* Fairy-light string */}
      <div aria-hidden className="flex justify-between">
        {Array.from({ length: 11 }, (_, i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-amber-400 shadow-[0_0_12px_3px] shadow-amber-500/60"
            style={{ marginTop: Math.round(Math.sin((i / 10) * Math.PI) * 24) }}
          />
        ))}
      </div>
      <p className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 px-3 py-1.5 text-sm text-amber-400">
        <Flame size={16} /> {cafe.hours}
      </p>
      <div className="relative isolate">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-40 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.32)_0%,rgba(245,158,11,0.14)_45%,transparent_75%)] blur-2xl"
        />
        <h1 className="relative font-serif text-5xl font-extrabold leading-none tracking-tight">{cafe.name}</h1>
      </div>
      <p className="text-lg text-amber-400">{cafe.tagline}</p>
      <p className="text-sm text-stone-400">{cafe.address}</p>
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <a href={cafe.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
          <MapPin size={16} /> Open in Google Maps
        </a>
        <a href="https://instagram.com/canvas_grove_bhp" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
          <Instagram size={16} /> Follow on Instagram
        </a>
      </div>
      <a href="#book" className="block rounded-2xl bg-amber-500 p-4 font-bold text-stone-950">
        Book Evening Table
      </a>
    </header>
  );
}
