import { motion } from "framer-motion";
export default function PageHeader({ title, sub, emoji }) {
  return (
    <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
      {emoji && <div className="mb-2 text-3xl">{emoji}</div>}
      <h1 className="font-display text-3xl font-bold text-cocoa sm:text-4xl">{title}</h1>
      {sub && <p className="mx-auto mt-2 max-w-xl font-serif text-xl italic text-cocoa/70">{sub}</p>}
    </motion.header>
  );
}
