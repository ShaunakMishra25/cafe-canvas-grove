"use client";

import { type FormEvent, useEffect, useState } from "react";
import { ArrowLeft, Check, Copy, MessageCircle } from "lucide-react";
import { cafe, whatsappLink } from "@/data/cafe";

const field =
  "w-full min-w-0 rounded-xl border border-stone-700 bg-stone-950 p-3 text-base outline-none focus:border-amber-400";

function Pills({ legend, options, value, onChange, isDisabled }: {
  legend: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  isDisabled?: (option: string) => boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const disabled = isDisabled?.(o) ?? false;
          return (
            <button
              key={o}
              type="button"
              aria-pressed={value === o}
              disabled={disabled}
              onClick={() => !disabled && onChange(o)}
              className={`rounded-full border px-4 py-2 text-sm ${
                disabled
                  ? "cursor-not-allowed border-stone-800 text-stone-600 line-through"
                  : value === o
                    ? "border-amber-400 bg-amber-400 font-semibold text-stone-950"
                    : "border-stone-700 text-stone-300"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function slotMinutes(slot: string) {
  const [time, period] = slot.split(" ");
  const [h, m] = time.split(":").map(Number);
  let hour = h % 12;
  if (period === "PM") hour += 12;
  return hour * 60 + m;
}

export default function BookingForm() {
  const [today, setToday] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    seating: cafe.seating[0],
    date: "",
    guests: cafe.guestOptions[0],
    time: cafe.timeSlots[0],
    note: "",
  });
  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  // Runs only in the browser, so the date and time are the visitor's local day
  useEffect(() => {
    const update = () => {
      const d = new Date();
      const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      setToday(local);
      setNow(d);
      setForm((f) => (f.date ? f : { ...f, date: local }));
    };
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const isSlotPast = (slot: string) => {
    if (!now || form.date !== today) return false;
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    return slotMinutes(slot) <= currentMinutes;
  };

  useEffect(() => {
    if (form.date === today && form.time && isSlotPast(form.time)) {
      const next = cafe.timeSlots.find((s) => !isSlotPast(s)) ?? "";
      setForm((f) => ({ ...f, time: next }));
    }
  });

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.time) return;
    setMessage(
      [
        `Table booking request: ${cafe.name}`,
        `Name: ${form.name.trim()}`,
        `Seating: ${form.seating}`,
        `Date: ${form.date}`,
        `Time: ${form.time}`,
        `Guests: ${form.guests}`,
        `Note: ${form.note.trim() || "None"}`,
      ].join("\n"),
    );
    setCopied(false);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      const area = document.createElement("textarea");
      area.value = message;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
    }
  }

  return (
    <section id="book" className="scroll-mt-6">
      {message ? (
        <div className="space-y-5 rounded-2xl border border-stone-800 bg-stone-900 p-4">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold">Booking request ready</h2>
            <p className="text-sm text-stone-400">Check your details, then send the message on WhatsApp.</p>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-stone-800 bg-stone-950 p-4 font-sans text-sm leading-relaxed text-stone-200">
            {message}
          </pre>
          <div className="space-y-3">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 p-3 font-semibold text-stone-950"
            >
              <MessageCircle size={18} /> Open WhatsApp
            </a>
            <button
              type="button"
              onClick={copyMessage}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-700 p-3 font-semibold text-stone-200"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Message Copied" : "Copy Message"}
            </button>
            <button
              type="button"
              onClick={() => setMessage("")}
              className="flex w-full items-center justify-center gap-2 p-2 text-sm text-stone-400 underline underline-offset-4"
            >
              <ArrowLeft size={16} /> Edit details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-stone-800 bg-stone-900 p-4">
          <h2 className="font-serif text-2xl font-bold">Book a table or BBQ</h2>
          <label className="block space-y-2 text-sm">
            Guest name
            <input required pattern=".*\S.*" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={field} />
          </label>
          <Pills legend="Seating preference" options={cafe.seating} value={form.seating} onChange={(v) => set("seating", v)} />
          <div className="grid grid-cols-2 gap-3">
            <label className="min-w-0 space-y-2 text-sm">
              Date
              <input type="date" required min={today} value={form.date} onChange={(e) => set("date", e.target.value)} className={field} />
            </label>
            <label className="space-y-2 text-sm">
              Guests
              <select value={form.guests} onChange={(e) => set("guests", e.target.value)} className={field}>
                {cafe.guestOptions.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
          </div>
          <Pills legend="Time slot" options={cafe.timeSlots} value={form.time} onChange={(v) => set("time", v)} isDisabled={isSlotPast} />
          {form.date === today && !cafe.timeSlots.some((s) => !isSlotPast(s)) && (
            <p className="text-sm text-amber-400">No time slots left today. Please choose tomorrow or a later date.</p>
          )}
          <label className="block space-y-2 text-sm">
            Special note (optional)
            <textarea rows={3} placeholder="Birthday setup, veg grill only…" value={form.note} onChange={(e) => set("note", e.target.value)} className={field} />
          </label>
          <button
            type="submit"
            disabled={!form.time}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 p-3 font-semibold text-stone-950 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <MessageCircle size={18} /> Confirm via WhatsApp
          </button>
        </form>
      )}
    </section>
  );
}
