import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import ProgressBar from "../components/ProgressBar";
import { quiz } from "../data/quiz";

export default function BirthdayQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const done = step >= quiz.length;
  const pick = (o) => { setAnswers((a) => [...a, o]); setStep((s) => s + 1); };
  return (
    <>
      <PageHeader title="How Well Do You Know Yourself?" sub="No wrong answers. Only iconic ones." emoji="🎀" />
      <div className="mx-auto max-w-xl">
        <ProgressBar value={(Math.min(step, quiz.length) / quiz.length) * 100} />
        <p className="mb-4 mt-2 text-center text-xs uppercase tracking-widest opacity-60">{done ? "Complete" : `Question ${step + 1} of ${quiz.length}`}</p>
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={step} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.35 }}>
              <h2 className="mb-5 text-center font-serif text-3xl font-semibold">{quiz[step].q}</h2>
              <div className="grid gap-3">
                {quiz[step].options.map((o) => (
                  <motion.button key={o} whileHover={{ scale: 1.03, x: 4 }} whileTap={{ scale: 0.97 }} onClick={() => pick(o)} className="glass rounded-2xl px-5 py-4 text-left">{o}</motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-8 text-center">
              <motion.div animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-6xl">👑</motion.div>
              <h2 className="mt-3 font-display text-2xl font-bold">Congratulations! You've officially completed 25 years of being iconic.</h2>
              <ul className="mt-5 space-y-1 font-hand text-xl">{answers.map((a, i) => <li key={i}>{a}</li>)}</ul>
              <button onClick={() => { setStep(0); setAnswers([]); }} className="mt-6 rounded-full bg-rose px-6 py-2 text-white shadow">Play again</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
