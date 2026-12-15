import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Pencil, Plus, Trash2 } from "lucide-react";
import api, { errMsg } from "../services/api";
import { useToast } from "../context/ToastContext";
import Modal from "./Modal";
import ProgressBar from "./ProgressBar";

// One reusable planner powering both the Wishlist and the Bucket List
export default function Planner({ endpoint, titleKey, categories, withDates, withProgress, placeholder, celebrate, empty }) {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [cat, setCat] = useState("");
  const [sort, setSort] = useState("newest");
  const [form, setForm] = useState(null);

  useEffect(() => {
    api.get(endpoint, { params: { limit: 200 } }).then((r) => setItems(r.data.items)).catch((e) => toast(errMsg(e), "error")).finally(() => setLoading(false));
  }, [endpoint]); // eslint-disable-line

  const shown = useMemo(() => {
    let l = items.filter((i) => (filter === "all" || (filter === "done") === i.isCompleted) && (!cat || i.category === cat));
    const t = (i) => (i.targetDate ? new Date(i.targetDate).getTime() : 8.64e15);
    if (sort === "deadline") l = [...l].sort((a, b) => t(a) - t(b));
    if (sort === "category") l = [...l].sort((a, b) => a.category.localeCompare(b.category));
    return l;
  }, [items, filter, cat, sort]);

  const total = items.length, done = items.filter((i) => i.isCompleted).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const openForm = (i) => setForm(i ? { ...i, targetDate: i.targetDate ? i.targetDate.slice(0, 10) : "" } : { [titleKey]: "", description: "", category: Object.keys(categories)[0], targetDate: "" });
  const save = async (e) => {
    e.preventDefault();
    const body = { [titleKey]: form[titleKey], description: form.description || "", category: form.category };
    if (withDates) body.targetDate = form.targetDate || null;
    try {
      if (form._id) { const { data } = await api.put(`${endpoint}/${form._id}`, body); setItems((a) => a.map((x) => (x._id === data._id ? data : x))); }
      else { const { data } = await api.post(endpoint, body); setItems((a) => [data, ...a]); }
      setForm(null); toast("Saved ✨");
    } catch (err) { toast(errMsg(err), "error"); }
  };
  const toggle = async (i) => {
    try {
      const { data } = await api.put(`${endpoint}/${i._id}`, { isCompleted: !i.isCompleted });
      setItems((a) => a.map((x) => (x._id === i._id ? data : x)));
      if (data.isCompleted) toast(celebrate, "celebrate");
    } catch (err) { toast(errMsg(err), "error"); }
  };
  const remove = async (i) => {
    if (!window.confirm(`Delete "${i[titleKey]}"?`)) return;
    try { await api.delete(`${endpoint}/${i._id}`); setItems((a) => a.filter((x) => x._id !== i._id)); toast("Deleted"); } catch (err) { toast(errMsg(err), "error"); }
  };

  return (
    <div className="mx-auto max-w-3xl">
      {withProgress && (
        <div className="glass mb-6 rounded-3xl p-5">
          <div className="mb-3 grid grid-cols-3 text-center">
            {[["Total", total], ["Done", done], ["Pending", total - done]].map(([l, v]) => (
              <div key={l}><motion.p key={v} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="font-display text-3xl font-bold">{v}</motion.p><p className="text-xs uppercase tracking-widest opacity-60">{l}</p></div>
            ))}
          </div>
          <ProgressBar value={pct} />
          <p className="mt-2 text-center text-sm">{pct}% complete</p>
        </div>
      )}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <button onClick={() => openForm()} className="flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm text-white shadow-lg"><Plus size={16} />Add new</button>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter" className="w-auto! py-2! text-sm"><option value="all">All</option><option value="pending">Pending</option><option value="done">Completed</option></select>
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category" className="w-auto! py-2! text-sm"><option value="">All categories</option>{Object.entries(categories).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="w-auto! py-2! text-sm"><option value="newest">Newest</option>{withDates && <option value="deadline">Deadline</option>}<option value="category">Category</option></select>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((n) => <div key={n} className="glass h-20 animate-pulse rounded-2xl" />)}</div>
      ) : shown.length === 0 ? (
        <div className="glass rounded-3xl p-10 text-center font-serif text-xl italic">{empty}</div>
      ) : (
        <ul className="space-y-3">
          <AnimatePresence>
            {shown.map((i) => (
              <motion.li key={i._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }} className="glass flex items-start gap-3 rounded-2xl p-4">
                <button onClick={() => toggle(i)} aria-label={i.isCompleted ? "Mark pending" : "Mark complete"}
                  className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition ${i.isCompleted ? "border-rose bg-rose text-white" : "border-rose/60 bg-white/50"}`}>
                  <AnimatePresence>{i.isCompleted && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check size={16} /></motion.span>}</AnimatePresence>
                </button>
                <div className="min-w-0 flex-1">
                  <span className="relative inline-block font-medium">
                    <span className={i.isCompleted ? "opacity-50" : ""}>{i[titleKey]}</span>
                    <motion.span className="absolute left-0 top-1/2 h-0.5 bg-rose" initial={false} animate={{ width: i.isCompleted ? "100%" : 0 }} transition={{ duration: 0.45 }} />
                  </span>
                  {i.description && <p className="mt-0.5 text-sm opacity-70">{i.description}</p>}
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded-full bg-lavender/70 px-2.5 py-0.5">{categories[i.category]}</span>
                    {i.targetDate && <span className="rounded-full bg-blush/80 px-2.5 py-0.5">🗓 {new Date(i.targetDate).toLocaleDateString()}</span>}
                  </div>
                </div>
                <button onClick={() => openForm(i)} aria-label="Edit" className="rounded-full p-1.5 hover:bg-white/70"><Pencil size={16} /></button>
                <button onClick={() => remove(i)} aria-label="Delete" className="rounded-full p-1.5 hover:bg-white/70"><Trash2 size={16} /></button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <Modal open={!!form} onClose={() => setForm(null)}>
        {form && (
          <form onSubmit={save} className="flex flex-col gap-3 pt-4">
            <h2 className="font-display text-xl font-bold">{form._id ? "Edit" : "Add something lovely"}</h2>
            <input required autoFocus maxLength={200} value={form[titleKey]} onChange={(e) => setForm({ ...form, [titleKey]: e.target.value })} placeholder={placeholder} />
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description (optional)" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{Object.entries(categories).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            {withDates && <label className="text-sm">Target date (optional)<input type="date" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} className="mt-1" /></label>}
            <button className="rounded-full bg-rose py-2.5 text-white shadow">Save</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
