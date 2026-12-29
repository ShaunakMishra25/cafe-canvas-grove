"use client";

import { MessageCircle, UtensilsCrossed } from "lucide-react";
import { cafe, whatsappLink } from "@/data/cafe";

export default function StickyBottomBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-stone-800 bg-stone-950/80 backdrop-blur">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a href="#menu" className="flex items-center justify-center gap-2 rounded-xl border border-amber-500/50 p-3 font-semibold text-amber-400">
          <UtensilsCrossed size={18} /> View Menu
        </a>
        <a
          href={whatsappLink(`Hi ${cafe.name}, is a table available this evening?`)}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 p-3 font-semibold text-stone-950"
        >
          <MessageCircle size={18} /> WhatsApp Now
        </a>
      </div>
    </nav>
  );
}
