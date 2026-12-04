/** Original KidsPlay mascots — simple hand-drawn inline SVG animals. */

export interface MascotInfo {
  id: string;
  name: string;
  role: string;
  color: string; // tailwind bg class for chips/cards
}

export const MASCOTS: MascotInfo[] = [
  { id: "pip", name: "Pip the Panda", role: "Loves letters", color: "bg-emerald-300" },
  { id: "milo", name: "Milo the Monkey", role: "Counts everything", color: "bg-amber-300" },
  { id: "olive", name: "Olive the Owl", role: "Knows shapes & colors", color: "bg-violet-300" },
  { id: "faye", name: "Faye the Fox", role: "Sings and draws", color: "bg-orange-300" },
];

function Pip({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Pip the Panda" role="img">
      <circle cx="24" cy="24" r="14" fill="#374151" />
      <circle cx="76" cy="24" r="14" fill="#374151" />
      <circle cx="50" cy="54" r="38" fill="#ffffff" stroke="#e5e7eb" strokeWidth="2" />
      <ellipse cx="36" cy="48" rx="8" ry="10" fill="#374151" transform="rotate(-15 36 48)" />
      <ellipse cx="64" cy="48" rx="8" ry="10" fill="#374151" transform="rotate(15 64 48)" />
      <circle cx="37" cy="47" r="3.2" fill="#fff" />
      <circle cx="63" cy="47" r="3.2" fill="#fff" />
      <ellipse cx="50" cy="62" rx="5" ry="3.6" fill="#374151" />
      <path d="M50 66 q0 5 -6 5 M50 66 q0 5 6 5" stroke="#374151" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="26" cy="64" r="5" fill="#fda4af" opacity="0.7" />
      <circle cx="74" cy="64" r="5" fill="#fda4af" opacity="0.7" />
    </svg>
  );
}

function Milo({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Milo the Monkey" role="img">
      <circle cx="16" cy="50" r="11" fill="#b45309" />
      <circle cx="16" cy="50" r="5.5" fill="#fde68a" />
      <circle cx="84" cy="50" r="11" fill="#b45309" />
      <circle cx="84" cy="50" r="5.5" fill="#fde68a" />
      <circle cx="50" cy="52" r="38" fill="#b45309" />
      <ellipse cx="50" cy="62" rx="24" ry="19" fill="#fde68a" />
      <ellipse cx="50" cy="40" rx="20" ry="13" fill="#fde68a" />
      <circle cx="40" cy="40" r="4" fill="#1f2937" />
      <circle cx="60" cy="40" r="4" fill="#1f2937" />
      <circle cx="41.5" cy="38.5" r="1.4" fill="#fff" />
      <circle cx="61.5" cy="38.5" r="1.4" fill="#fff" />
      <ellipse cx="50" cy="56" rx="4" ry="2.6" fill="#92400e" />
      <path d="M40 66 q10 8 20 0" stroke="#92400e" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="58" r="4.6" fill="#fda4af" opacity="0.65" />
      <circle cx="70" cy="58" r="4.6" fill="#fda4af" opacity="0.65" />
    </svg>
  );
}

function Olive({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Olive the Owl" role="img">
      <path d="M22 30 L14 8 L38 18 Z" fill="#7c3aed" />
      <path d="M78 30 L86 8 L62 18 Z" fill="#7c3aed" />
      <ellipse cx="50" cy="56" rx="36" ry="38" fill="#8b5cf6" />
      <ellipse cx="50" cy="68" rx="22" ry="20" fill="#ede9fe" />
      <circle cx="37" cy="46" r="11" fill="#fff" />
      <circle cx="63" cy="46" r="11" fill="#fff" />
      <circle cx="37" cy="46" r="5" fill="#1f2937" />
      <circle cx="63" cy="46" r="5" fill="#1f2937" />
      <circle cx="38.8" cy="44.2" r="1.8" fill="#fff" />
      <circle cx="64.8" cy="44.2" r="1.8" fill="#fff" />
      <path d="M44 56 L56 56 L50 64 Z" fill="#f59e0b" />
      <path d="M36 74 q4 3 8 0 M48 78 q4 3 8 0 M42 68 q4 3 8 0" stroke="#c4b5fd" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Faye({ size = 96 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Faye the Fox" role="img">
      <path d="M26 34 L18 6 L46 20 Z" fill="#ea580c" />
      <path d="M74 34 L82 6 L54 20 Z" fill="#ea580c" />
      <path d="M27 30 L23 14 L40 21 Z" fill="#fed7aa" />
      <path d="M73 30 L77 14 L60 21 Z" fill="#fed7aa" />
      <circle cx="50" cy="54" r="36" fill="#f97316" />
      <path d="M22 62 q28 34 56 0 q-6 22 -28 22 q-22 0 -28 -22" fill="#fff7ed" />
      <circle cx="37" cy="48" r="4" fill="#1f2937" />
      <circle cx="63" cy="48" r="4" fill="#1f2937" />
      <circle cx="38.5" cy="46.5" r="1.4" fill="#fff" />
      <circle cx="64.5" cy="46.5" r="1.4" fill="#fff" />
      <ellipse cx="50" cy="62" rx="5.4" ry="4" fill="#7c2d12" />
      <path d="M50 66 q0 5 -6 5 M50 66 q0 5 6 5" stroke="#7c2d12" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Mascot({ id, size = 96 }: { id: string; size?: number }) {
  switch (id) {
    case "milo":
      return <Milo size={size} />;
    case "olive":
      return <Olive size={size} />;
    case "faye":
      return <Faye size={size} />;
    default:
      return <Pip size={size} />;
  }
}
