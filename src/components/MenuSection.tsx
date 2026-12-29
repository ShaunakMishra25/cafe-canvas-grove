"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { cafe, categories, type Category } from "@/data/cafe";

export default function MenuSection() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Category | "All">("All");
  const [vegOnly, setVegOnly] = useState(false);
  const q = query.trim().toLowerCase();
  const items = cafe.menu.filter(
    (i) =>
      (active === "All" || i.category === active) &&
      (!vegOnly || i.veg === true) &&
      `${i.name} ${i.desc}`.toLowerCase().includes(q),
  );

  return (
    <section id="menu" className="scroll-mt-6 space-y-4">
      <h2 className="font-serif text-2xl font-bold">Menu</h2>
      <div className="flex items-center gap-2">
        <label className="relative block min-w-0 flex-1">
          <Search size={18} className="absolute left-3 top-3.5 text-stone-500" />
          <input
            type="search"
            aria-label="Search menu"
            placeholder="Search dishes or drinks"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-stone-700 bg-stone-900 py-3 pl-10 pr-3 text-base outline-none focus:border-amber-400"
          />
        </label>
        <button
          type="button"
          aria-pressed={vegOnly}
          onClick={() => setVegOnly((v) => !v)}
          className={`shrink-0 rounded-xl border px-3 py-3 text-sm ${
            vegOnly ? "border-emerald-400 bg-emerald-400 font-semibold text-stone-950" : "border-stone-700 text-stone-300"
          }`}
        >
          Veg Only
        </button>
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
              active === c ? "border-amber-400 bg-amber-400 font-semibold text-stone-950" : "border-stone-700 text-stone-300"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="divide-y divide-stone-800 rounded-2xl border border-stone-800 bg-stone-900 px-4">
        {items.map((i) => (
          <li key={i.name} className="flex gap-3 py-4">
            <span
              role="img"
              aria-label={i.veg ? "Veg" : "Non-veg"}
              className={`mt-1 grid size-4 shrink-0 place-items-center border ${i.veg ? "border-emerald-500" : "border-red-500"}`}
            >
              <span className={`size-2 rounded-full ${i.veg ? "bg-emerald-500" : "bg-red-500"}`} />
            </span>
            <div className="flex-1">
              <h3 className="font-semibold">{i.name}</h3>
              <p className="text-sm text-stone-400">{i.desc}</p>
              {i.tag && (
                <span className="mt-2 inline-block rounded-full bg-amber-500/15 px-2 py-0.5 text-xs text-amber-400">{i.tag}</span>
              )}
            </div>
            <span className="font-semibold text-amber-400">₹{i.price}</span>
          </li>
        ))}
        {items.length === 0 && (
          <li className="py-6 text-center text-stone-400">No matches. Try another word or choose All.</li>
        )}
      </ul>
      <p className="text-xs text-stone-500">{cafe.priceNote}</p>
    </section>
  );
}
