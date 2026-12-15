import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookHeart, Gift, Hourglass, ListChecks, Plus, Smile } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import ProgressBar from "../components/ProgressBar";
import { MOODS } from "../components/MoodCalendar";
import { config } from "../data/config";

const cards = [["/journal", "My Daily Journal", BookHeart], ["/wishlist", "My Wishlist", Gift], ["/bucket-list", "My Bucket List", ListChecks], ["/moods", "My Mood Calendar", Smile], ["/time-capsule", "My Time Capsule", Hourglass]];

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(null);
  const [mood, setMood] = useState(null);
  useEffect(() => {
    api.get("/bucketlist", { params: { limit: 200 } }).then((r) => setTasks(r.data.items)).catch(() => setTasks([]));
    api.get("/moods", { params: { latest: 1 } }).then((r) => setMood(r.data.items[0] || null)).catch(() => {});
  }, []);
  const pending = (tasks || []).filter((t) => !t.isCompleted);
  const pct = tasks?.length ? Math.round(((tasks.length - pending.length) / tasks.length) * 100) : 0;
  const quote = config.quotes[new Date().getDate() % config.quotes.length];
  return (
    <>
      <header className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Your Little Corner of the World</h1>
        <p className="mt-2 font-serif text-xl italic">A little space for your thoughts, dreams, plans and everything in between.</p>
      </header>
      <div className="glass mb-6 rounded-3xl p-6 text-center">
        <p className="font-hand text-3xl">Welcome, {user.name.split(" ")[0]} 🌸</p>
        <p className="text-sm opacity-70">{new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
        <p className="mt-3 font-serif text-xl italic">“{quote}”</p>
        <Link to="/journal?new=1" className="mt-4 inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2 text-sm text-white shadow"><Plus size={16} />New journal entry</Link>
      </div>
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="glass rounded-3xl p-5">
          <h2 className="font-display font-bold">Bucket list progress</h2>
          {tasks === null ? <div className="mt-3 h-12 animate-pulse rounded-xl bg-white/50" /> : (<>
            <div className="my-3"><ProgressBar value={pct} /></div>
            <p className="text-sm">{pct}% done · {pending.length} pending</p>
            <ul className="mt-2 space-y-1 text-sm">{pending.slice(0, 4).map((t) => <li key={t._id}>◻︎ {t.title}</li>)}</ul>
          </>)}
        </div>
        <div className="glass rounded-3xl p-5 text-center">
          <h2 className="font-display font-bold">Latest mood</h2>
          {mood ? (<><div className="mt-2 text-5xl">{MOODS[mood.mood].e}</div><p className="mt-1">{MOODS[mood.mood].label} · {mood.date}</p></>) : <p className="mt-4 font-serif italic">No check-ins yet. How are you today?</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {cards.map(([to, label, Icon], i) => (
          <motion.div key={to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -6 }}>
            <Link to={to} className="glass flex flex-col items-center gap-2 rounded-3xl p-6 text-center"><Icon className="text-rose" size={28} /><span className="font-medium">{label}</span></Link>
          </motion.div>
        ))}
      </div>
    </>
  );
}
