import { motion } from "framer-motion";

export const MOODS = {
  happy: { e: "🌸", label: "Happy", c: "bg-pink-200/70" }, sad: { e: "🌧️", label: "Sad", c: "bg-sky-200/70" },
  excited: { e: "🌻", label: "Excited", c: "bg-amber-200/70" }, tired: { e: "☁️", label: "Tired", c: "bg-slate-200/80" },
  peaceful: { e: "🌙", label: "Peaceful", c: "bg-indigo-200/70" }, anxious: { e: "🦋", label: "Anxious", c: "bg-purple-200/70" },
  grateful: { e: "💗", label: "Grateful", c: "bg-rose/40" }, overwhelmed: { e: "⛈️", label: "Overwhelmed", c: "bg-stone-300/70" },
};
export const ymd = (y, m, d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export default function MoodCalendar({ month, entries, selected, onSelect }) {
  const y = month.getFullYear(), m = month.getMonth();
  const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const now = new Date(), today = ymd(now.getFullYear(), now.getMonth(), now.getDate());
  return (
    <div>
      <div className="mb-2 grid grid-cols-7 text-center text-xs uppercase tracking-wider opacity-60">{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i}>{d}</div>)}</div>
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const date = ymd(y, m, d), en = entries[date];
          return (
            <motion.button key={i} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }} onClick={() => onSelect(date)} aria-label={`${date}${en ? ", " + en.mood : ""}`}
              className={`flex aspect-square flex-col items-center justify-center rounded-xl text-xs transition ${en ? MOODS[en.mood].c : "bg-white/40"} ${selected === date ? "ring-2 ring-rose" : ""} ${today === date ? "font-bold underline" : ""}`}>
              <span>{d}</span>{en && <span className="text-base leading-none">{MOODS[en.mood].e}</span>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
