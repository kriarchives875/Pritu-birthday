import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import Cake from "../components/Cake";
import { config } from "../data/config";

const days = Math.ceil((new Date(config.birthday + "T00:00:00") - new Date()) / 864e5);
const countdown = days > 0 ? `${days} day${days > 1 ? "s" : ""} until your special day 🎈` : days === 0 ? "It's today! Happy birthday 🎂" : "Wishing you the happiest year ahead 💗";

const fade = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.7 } });

export default function Home() {
  const nav = useNavigate();
  const enter = () => nav("/reasons"); // click = user gesture, so the browser allows audio
  return (
    <section className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-5 py-12 text-center">
      <motion.p {...fade(0.1)} className="glass mb-4 rounded-full px-4 py-1.5 text-sm">{countdown}</motion.p>
      <motion.h1 {...fade(0.25)} className="font-display text-4xl font-bold leading-tight sm:text-6xl">A Little World Made Just for You ✨</motion.h1>
      <motion.p {...fade(0.4)} className="mt-3 font-hand text-5xl text-rose sm:text-6xl">{config.herName}</motion.p>
      <motion.h2 {...fade(0.55)} className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">Happy 25th Birthday, Beautiful Human!</motion.h2>
      <div className="my-6"><Cake /></div>
      <motion.p {...fade(1.1)} className="max-w-md font-serif text-xl italic text-cocoa/80">Today, the internet has a little corner that belongs entirely to you.</motion.p>
      <motion.button {...fade(1.3)} whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }} onClick={enter}
        className="glass mt-8 flex items-center gap-2 rounded-full bg-linear-to-r from-rose/70 to-lavender/80 px-8 py-4 font-medium shadow-xl">
        <Sparkles size={18} /> Enter Your Little World
      </motion.button>
    </section>
  );
}
