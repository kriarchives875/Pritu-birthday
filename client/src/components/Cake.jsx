import { motion } from "framer-motion";
export default function Cake() {
  const candles = Array.from({ length: 25 }, (_, i) => 48 + i * 8.5);
  return (
    <motion.svg viewBox="0 0 300 250" className="mx-auto w-64 drop-shadow-xl sm:w-80" initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 0.6 }} role="img" aria-label="Birthday cake with 25 candles">
      <ellipse cx="150" cy="232" rx="135" ry="12" fill="#eadccb" />
      <rect x="22" y="160" width="256" height="70" rx="18" fill="#d99aa8" />
      <rect x="40" y="118" width="220" height="48" rx="16" fill="#fff7ef" />
      <path d="M40 130 q10 22 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="#f8d7de" />
      <path d="M22 175 q12 20 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="#fff7ef" opacity=".85" />
      {candles.map((x, i) => (
        <g key={i}>
          <rect x={x - 2} y="98" width="4" height="22" rx="1.5" fill={i % 2 ? "#d9cdee" : "#f8d7de"} />
          <motion.ellipse cx={x} cy="93" rx="3" ry="5.5" fill="#ffc46b" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            animate={{ scaleY: [1, 1.35, 0.9, 1.2, 1], opacity: [1, 0.85, 1] }} transition={{ duration: 0.9 + (i % 5) * 0.12, repeat: Infinity }} />
        </g>
      ))}
    </motion.svg>
  );
}
