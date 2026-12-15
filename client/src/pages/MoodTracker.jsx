import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import api, { errMsg } from "../services/api";
import { useToast } from "../context/ToastContext";
import MoodCalendar, { MOODS, ymd } from "../components/MoodCalendar";
import PageHeader from "../components/PageHeader";

export default function MoodTracker() {
  const toast = useToast();
  const now = new Date();
  const [month, setMonth] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const [entries, setEntries] = useState({});
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(ymd(now.getFullYear(), now.getMonth(), now.getDate()));
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");

  const ym = ymd(month.getFullYear(), month.getMonth(), 1).slice(0, 7);
  useEffect(() => {
    setLoading(true);
    api.get("/moods", { params: { month: ym } }).then((r) => setEntries(Object.fromEntries(r.data.items.map((e) => [e.date, e])))).catch((e) => toast(errMsg(e), "error")).finally(() => setLoading(false));
  }, [ym]); // eslint-disable-line
  useEffect(() => { const e = entries[selected]; setMood(e?.mood || ""); setNote(e?.note || ""); }, [selected, entries]);

  const save = async () => {
    if (!mood) return toast("Pick a mood first 🌸", "error");
    try { const { data } = await api.post("/moods", { date: selected, mood, note }); setEntries((x) => ({ ...x, [selected]: data })); toast("Check-in saved 💗"); } catch (e) { toast(errMsg(e), "error"); }
  };
  const del = async () => {
    const e = entries[selected]; if (!e || !window.confirm("Delete this check-in?")) return;
    try { await api.delete(`/moods/${e._id}`); setEntries((x) => { const c = { ...x }; delete c[selected]; return c; }); toast("Removed"); } catch (err) { toast(errMsg(err), "error"); }
  };

  const counts = useMemo(() => { const c = {}; Object.values(entries).forEach((e) => (c[e.mood] = (c[e.mood] || 0) + 1)); return c; }, [entries]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

  return (
    <>
      <PageHeader title="A Little Check-in With Myself" sub="Every version of you deserves kindness, even on the difficult days." emoji="🌙" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <button aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="rounded-full p-2 hover:bg-white/60"><ChevronLeft /></button>
            <h2 className="font-display text-xl font-bold">{month.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</h2>
            <button aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="rounded-full p-2 hover:bg-white/60"><ChevronRight /></button>
          </div>
          {loading ? <div className="h-64 animate-pulse rounded-2xl bg-white/40" /> : <MoodCalendar month={month} entries={entries} selected={selected} onSelect={setSelected} />}
        </div>
        <div className="space-y-6">
          <div className="glass rounded-3xl p-5">
            <h2 className="font-display font-bold">{new Date(selected + "T00:00:00").toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</h2>
            <div className="my-3 grid grid-cols-4 gap-2">
              {Object.entries(MOODS).map(([k, v]) => (
                <motion.button key={k} whileTap={{ scale: 0.9 }} onClick={() => setMood(k)} className={`rounded-2xl p-2 text-center text-xs ${mood === k ? "bg-rose/70 text-white shadow" : "bg-white/50"}`}><span className="block text-2xl">{v.e}</span>{v.label}</motion.button>
              ))}
            </div>
            <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="How was your day? (optional)" maxLength={2000} className="w-full" />
            <div className="mt-3 flex gap-2"><button onClick={save} className="flex-1 rounded-full bg-rose py-2 text-white shadow">{entries[selected] ? "Update" : "Save"}</button>{entries[selected] && <button onClick={del} className="rounded-full bg-white/70 px-4">Delete</button>}</div>
          </div>
          <div className="glass rounded-3xl p-5">
            <h2 className="font-display font-bold">This month</h2>
            {total === 0 ? <p className="mt-2 font-serif italic">No check-ins yet this month.</p> : (<>
              <p className="mb-3 text-sm">Mostly feeling {MOODS[top[0]].e} <b>{MOODS[top[0]].label}</b> · {total} check-in{total > 1 ? "s" : ""}</p>
              <div className="space-y-1.5">{Object.entries(counts).map(([k, n]) => (
                <div key={k} className="flex items-center gap-2 text-xs"><span className="w-20">{MOODS[k].e} {MOODS[k].label}</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/60"><motion.div className="h-full rounded-full bg-rose/70" initial={{ width: 0 }} animate={{ width: `${(n / total) * 100}%` }} /></div><span>{n}</span></div>
              ))}</div>
            </>)}
          </div>
        </div>
      </div>
    </>
  );
}
