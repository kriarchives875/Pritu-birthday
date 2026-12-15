import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { wishes } from "../data/wishes";

export default function Wishes() {
  return (
    <>
      <PageHeader title="25 Wishes for Your 25th Year" sub="May this be your softest, bravest year yet." emoji="🌟" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {wishes.map(([icon, text], i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: (i % 3) * 0.08 }}
            whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} className="glass flex items-center gap-4 rounded-3xl p-5">
            <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3 + (i % 3) }} className="text-4xl">{icon}</motion.span>
            <p><span className="font-hand text-lg text-rose">Wish {i + 1}</span><br /><span className="font-serif text-xl leading-tight">{text}</span></p>
          </motion.div>
        ))}
      </div>
    </>
  );
}
