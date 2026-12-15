import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { letter } from "../data/letter";

export default function BirthdayLetter() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PageHeader title="A Letter From Me to You" emoji="✉️" />
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button key="env" exit={{ opacity: 0, y: -40, scale: 0.9 }} onClick={() => setOpen(true)} whileHover={{ scale: 1.03 }} className="glass relative mx-auto block aspect-16/10 w-full max-w-md overflow-hidden rounded-3xl" aria-label="Open the letter">
            <div className="absolute inset-0 bg-linear-to-br from-warm to-blush/70" />
            <div className="absolute inset-x-0 top-0 h-3/5 bg-rose/50 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute inset-0 grid place-items-center text-5xl">💗</motion.span>
            <span className="absolute inset-x-0 bottom-3 font-hand text-2xl">Tap to open</span>
          </motion.button>
        ) : (
          <motion.article key="paper" initial={{ opacity: 0, y: 60, rotateX: 40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.8 }} className="paper relative mx-auto max-w-2xl rounded-3xl p-6 shadow-2xl sm:p-10">
            <span className="absolute right-5 top-4 text-3xl">🌷</span><span className="absolute bottom-4 left-5 text-3xl">🌸</span>
            <p className="font-hand text-3xl">{letter.greeting}</p>
            {letter.sections.map((s, i) => (
              <motion.section key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-6">
                <h2 className="font-display text-lg font-bold text-rose">{i + 1}. {s.title}</h2>
                <p className="mt-1 whitespace-pre-line font-hand text-2xl leading-8">{s.body}</p>
              </motion.section>
            ))}
            <p className="mt-8 font-serif text-2xl italic">{letter.closing}</p>
            <p className="mt-6 whitespace-pre-line font-hand text-2xl">{letter.signoff}</p>
          </motion.article>
        )}
      </AnimatePresence>
    </>
  );
}
