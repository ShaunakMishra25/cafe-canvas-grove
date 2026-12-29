import { cafe } from "@/data/cafe";

export default function Footer() {
  return (
    <footer className="text-center text-xs text-stone-500">
      <p>Concept Demo · {cafe.name} (@{cafe.instagram})</p>
    </footer>
  );
}
