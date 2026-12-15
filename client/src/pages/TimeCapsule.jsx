import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock } from "lucide-react";
import api, { errMsg } from "../services/api";
import { useToast } from "../context/ToastContext";
import PageHeader from "../components/PageHeader";

const oneYear = () => { const d = new Date(); d.setFullYear(d.getFullYear() + 1); return d.toISOString().slice(0, 10); };
const parse = (m) => { try { return JSON.parse(m); } catch { return { letter: m, wishes: [], predictions: "", reminder: "" }; } };

function Countdown({ target }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((new Date(target) - now) / 1000));
  const parts = [["days", Math.floor(s / 86400)], ["hrs", Math.floor((s % 86400) / 3600)], ["min", Math.floor((s % 3600) / 60)], ["sec", s % 60]];
  return <div className="mt-4 flex justify-center gap-3">{parts.map(([l, v]) => <div key={l} className="glass w-16 rounded-2xl py-2"><p className="font-display text-2xl font-bold">{v}</p><p className="text-[10px] uppercase tracking-widest">{l}</p></div>)}</div>;
}

export default function TimeCapsule() {
  const toast = useToast();
  const [capsule, setCapsule] = useState(undefined);
  const [writing, setWriting] = useState(false);
  const [f, setF] = useState({ letter: "", w1: "", w2: "", w3: "", predictions: "", reminder: "", date: oneYear() });

  const load = useCallback(() => api.get("/timecapsule").then((r) => setCapsule(r.data.capsule)).catch((e) => { toast(errMsg(e), "error"); setCapsule(null); }), []); // eslint-disable-line
  useEffect(() => { load(); }, [load]);
  // When the countdown ends, fetch again so the server can reveal the message
  useEffect(() => {
    if (!capsule?.locked) return;
    const ms = new Date(capsule.targetUnlockDate) - Date.now();
    if (ms > 2147483000) return;
    const t = setTimeout(load, ms + 1500);
    return () => clearTimeout(t);
  }, [capsule, load]);

  const seal = async (e) => {
    e.preventDefault();
    const message = JSON.stringify({ letter: f.letter, wishes: [f.w1, f.w2, f.w3].filter(Boolean), predictions: f.predictions, reminder: f.reminder });
    const body = { message, targetUnlockDate: new Date(f.date + "T00:00:00").toISOString() };
    if (capsule && !window.confirm("This replaces your current capsule. Continue?")) return;
    try { const { data } = capsule ? await api.put(`/timecapsule/${capsule._id}`, body) : await api.post("/timecapsule", body); setCapsule(data.capsule); setWriting(false); toast("Sealed with love 💌"); } catch (err) { toast(errMsg(err), "error"); }
  };

  if (capsule === undefined) return <div className="glass h-64 animate-pulse rounded-3xl" />;
  const content = capsule && !capsule.locked ? parse(capsule.message) : null;

  return (
    <>
      <PageHeader title="A Little Message for the Girl You'll Be One Year From Now" emoji="💌" />
      {capsule && !writing && (
        <div className="glass mx-auto max-w-xl rounded-3xl p-8 text-center">
          <motion.div animate={capsule.locked ? { rotate: [0, -3, 3, 0] } : { y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="relative mx-auto grid h-28 w-40 place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-warm to-blush">
            <motion.div className="absolute inset-x-0 top-0 h-3/5 origin-top bg-rose/60 [clip-path:polygon(0_0,100%_0,50%_100%)]" animate={{ rotateX: capsule.locked ? 0 : 180 }} transition={{ duration: 1 }} />
            <span className="relative grid h-10 w-10 place-items-center rounded-full bg-rose text-white">{capsule.locked ? <Lock size={18} /> : <Unlock size={18} />}</span>
          </motion.div>
          {capsule.locked ? (<>
            <p className="mt-5 font-serif text-2xl italic">Sealed until {new Date(capsule.targetUnlockDate).toLocaleDateString(undefined, { dateStyle: "long" })}</p>
            <Countdown target={capsule.targetUnlockDate} />
          </>) : (
            <div className="paper mt-6 rounded-2xl p-6 text-left font-hand text-2xl leading-8">
              <p className="whitespace-pre-line">{content.letter}</p>
              {content.wishes?.length > 0 && <><p className="mt-4 text-rose">My three wishes</p>{content.wishes.map((w, i) => <p key={i}>✨ {w}</p>)}</>}
              {content.predictions && <><p className="mt-4 text-rose">Predictions</p><p className="whitespace-pre-line">{content.predictions}</p></>}
              {content.reminder && <><p className="mt-4 text-rose">How far I've come</p><p className="whitespace-pre-line">{content.reminder}</p></>}
            </div>
          )}
          <button onClick={() => setWriting(true)} className="mt-6 rounded-full bg-white/70 px-5 py-2 text-sm">{capsule.locked ? "Rewrite & reseal" : "Write a new capsule"}</button>
        </div>
      )}
      {(!capsule || writing) && (
        <motion.form onSubmit={seal} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass mx-auto flex max-w-xl flex-col gap-3 rounded-3xl p-6">
          <label className="text-sm font-medium">A letter to your future self<textarea required rows={6} value={f.letter} onChange={(e) => setF({ ...f, letter: e.target.value })} className="mt-1 w-full font-hand text-xl" placeholder="Dear future me..." /></label>
          <p className="text-sm font-medium">Three wishes for your future</p>
          {["w1", "w2", "w3"].map((k, i) => <input key={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} placeholder={`Wish ${i + 1}`} />)}
          <label className="text-sm font-medium">Predictions for your next year<textarea rows={2} value={f.predictions} onChange={(e) => setF({ ...f, predictions: e.target.value })} className="mt-1 w-full" /></label>
          <label className="text-sm font-medium">A reminder of how far you've come<textarea rows={2} value={f.reminder} onChange={(e) => setF({ ...f, reminder: e.target.value })} className="mt-1 w-full" /></label>
          <label className="text-sm font-medium">Unlock date<input type="date" required min={new Date(Date.now() + 864e5).toISOString().slice(0, 10)} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className="mt-1 w-full" /></label>
          <div className="flex gap-2"><button className="flex-1 rounded-full bg-rose py-2.5 text-white shadow">Seal the envelope 💌</button>{capsule && <button type="button" onClick={() => setWriting(false)} className="rounded-full bg-white/70 px-4">Cancel</button>}</div>
        </motion.form>
      )}
    </>
  );
}
