import { useMemo } from "react";
import { motion } from "framer-motion";

const bits = ["💗", "✨", "⭐", "🌸", "🎀", "🤍"];
export default function Background() {
  const items = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    e: bits[i % bits.length], left: Math.random() * 100, top: Math.random() * 100,
    size: 14 + Math.random() * 18, delay: Math.random() * 5, dur: 6 + Math.random() * 6,
  })), []);
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-blush/70 blur-3xl" animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={{ duration: 18, repeat: Infinity }} />
      <motion.div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-lavender/70 blur-3xl" animate={{ x: [0, -50, 0], y: [0, 60, 0] }} transition={{ duration: 22, repeat: Infinity }} />
      <motion.div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-beige/80 blur-3xl" animate={{ x: [0, 40, 0] }} transition={{ duration: 16, repeat: Infinity }} />
      {items.map((it, i) => (
        <motion.span key={i} className="absolute opacity-40" style={{ left: `${it.left}%`, top: `${it.top}%`, fontSize: it.size }}
          animate={{ y: [0, -26, 0], rotate: [0, 10, -10, 0], opacity: [0.25, 0.6, 0.25] }} transition={{ duration: it.dur, repeat: Infinity, delay: it.delay }}>
          {it.e}
        </motion.span>
      ))}
    </div>
  );
}
