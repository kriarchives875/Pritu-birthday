import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import api, { errMsg } from "../services/api";
import { useToast } from "../context/ToastContext";
import JournalEditor, { JOURNAL_CATS } from "../components/JournalEditor";
import PageHeader from "../components/PageHeader";

export default function Journal() {
  const toast = useToast();
  const [params] = useSearchParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [sort, setSort] = useState("-createdAt");
  const [editing, setEditing] = useState(params.get("new") ? {} : null);

  useEffect(() => {
    const t = setTimeout(() => {
      api.get("/journal", { params: { q, category: cat, sort, limit: 100 } }).then((r) => setItems(r.data.items)).catch((e) => toast(errMsg(e), "error")).finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [q, cat, sort]); // eslint-disable-line

  const saved = (doc) => { setItems((a) => (a.some((x) => x._id === doc._id) ? a.map((x) => (x._id === doc._id ? doc : x)) : [doc, ...a])); setEditing(doc); };
  const remove = async (e) => {
    if (!window.confirm(`Delete "${e.title}"? This can't be undone.`)) return;
    try { await api.delete(`/journal/${e._id}`); setItems((a) => a.filter((x) => x._id !== e._id)); if (editing?._id === e._id) setEditing(null); toast("Entry deleted"); } catch (err) { toast(errMsg(err), "error"); }
  };

  return (
    <>
      <PageHeader title="Between Me & My Thoughts" sub="Your thoughts deserve a little space of their own." emoji="📖" />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <button onClick={() => setEditing({})} className="mb-4 flex w-full items-center justify-center gap-2 rounded-full bg-rose py-2.5 text-white shadow-lg"><Plus size={16} />New entry</button>
          <div className="mb-4 flex flex-wrap gap-2">
            <div className="relative min-w-0 flex-1"><Search size={16} className="absolute left-3 top-3.5 opacity-50" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="w-full pl-9!" /></div>
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category" className="w-auto!"><option value="">All</option>{Object.entries(JOURNAL_CATS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="w-auto!"><option value="-createdAt">Newest</option><option value="createdAt">Oldest</option></select>
          </div>
          {loading ? <div className="space-y-3">{[1, 2, 3].map((n) => <div key={n} className="glass h-20 animate-pulse rounded-2xl" />)}</div>
            : items.length === 0 ? <div className="glass rounded-3xl p-8 text-center font-serif text-xl italic">Your first page is waiting. Write whatever you feel. 🌸</div>
            : (
              <ol className="relative space-y-3 border-l-2 border-rose/40 pl-5">
                <AnimatePresence>
                  {items.map((e) => (
                    <motion.li key={e._id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="relative">
                      <span className="absolute -left-6.75 top-5 h-3 w-3 rounded-full bg-rose ring-4 ring-white/70" />
                      <div className={`glass rounded-2xl p-4 ${editing?._id === e._id ? "ring-2 ring-rose" : ""}`}>
                        <div className="flex items-start justify-between gap-2">
                          <button onClick={() => setEditing(e)} className="min-w-0 text-left"><p className="truncate font-display font-bold">{e.title}</p><p className="text-xs opacity-60">{new Date(e.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })} · {JOURNAL_CATS[e.category]}</p></button>
                          <div className="flex shrink-0"><button onClick={() => setEditing(e)} aria-label="Edit" className="p-1.5"><Pencil size={15} /></button><button onClick={() => remove(e)} aria-label="Delete" className="p-1.5"><Trash2 size={15} /></button></div>
                        </div>
                        <p className="mt-1 line-clamp-2 font-hand text-xl leading-6">{e.content}</p>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ol>
            )}
        </div>
        <div>
          {editing ? <JournalEditor key={editing._id || "new"} entry={editing} onSaved={saved} onCancel={() => setEditing(null)} />
            : <div className="glass hidden rounded-3xl p-10 text-center font-serif text-xl italic lg:block">Pick an entry, or start a fresh page ✍️</div>}
        </div>
      </div>
    </>
  );
}
