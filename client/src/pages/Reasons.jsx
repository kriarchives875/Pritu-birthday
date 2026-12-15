import { useState } from "react";
import { motion } from "framer-motion";
import Envelope from "../components/Envelope";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { reasons } from "../data/reasons";

export default function Reasons() {
  const [active, setActive] = useState(null);
  const [seen, setSeen] = useState(new Set());
  const open = (i) => { setActive(i); setSeen((s) => new Set(s).add(i)); };
  const another = () => { const left = reasons.map((_, i) => i).filter((i) => !seen.has(i)); if (left.length) open(left[Math.floor(Math.random() * left.length)]); else setActive(null); };
  return (
    <>
      <PageHeader title="25 Reasons Why You're So Special" sub="Tap an envelope. Each one is a tiny truth." />
      <p className="glass mx-auto mb-6 w-fit rounded-full px-5 py-1.5 text-sm">💌 {seen.size} / {reasons.length} opened</p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        {reasons.map((_, i) => <Envelope key={i} label={`#${i + 1}`} opened={seen.has(i)} onClick={() => open(i)} />)}
      </div>
      <Modal open={active !== null} onClose={() => setActive(null)} paper>
        {active !== null && (
          <div className="py-6 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} transition={{ delay: 0.2 }} className="text-5xl">💗</motion.div>
            <p className="mt-3 font-hand text-xl text-rose">Reason #{active + 1}</p>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-3 font-serif text-3xl leading-snug">{reasons[active]}</motion.p>
            <button onClick={another} className="mt-6 rounded-full bg-rose px-6 py-2 text-sm text-white shadow">{seen.size === reasons.length ? "That's all 25 💞" : "Open another"}</button>
          </div>
        )}
      </Modal>
    </>
  );
}
