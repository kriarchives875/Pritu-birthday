import { useEffect, useState } from "react";
import { useBlocker } from "react-router-dom";
import { Save } from "lucide-react";
import api, { errMsg } from "../services/api";
import { useToast } from "../context/ToastContext";

export const JOURNAL_CATS = { daily: "My Daily Thoughts", random: "Random Thoughts & Little Things", wishlist: "My Wishlist" };

export default function JournalEditor({ entry, onSaved, onCancel }) {
  const toast = useToast();
  const initial = { title: entry.title || "", content: entry.content || "", category: entry.category || "daily" };
  const [form, setForm] = useState(initial);
  const [base, setBase] = useState(initial);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(base);

  // Warn before leaving the page or switching routes with unsaved text
  const blocker = useBlocker(({ currentLocation, nextLocation }) => dirty && currentLocation.pathname !== nextLocation.pathname);
  useEffect(() => { if (blocker.state === "blocked") (window.confirm("You have unsaved thoughts. Leave without saving?") ? blocker.proceed() : blocker.reset()); }, [blocker]);
  useEffect(() => {
    const h = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = entry._id ? await api.put(`/journal/${entry._id}`, form) : await api.post("/journal", form);
      setBase(form);
      toast("Saved to your journal 🌸");
      onSaved(data);
    } catch (err) { toast(errMsg(err), "error"); } finally { setSaving(false); }
  };
  const cancel = () => { if (!dirty || window.confirm("Discard your unsaved changes?")) onCancel(); };

  return (
    <form onSubmit={save} className="glass flex flex-col gap-3 rounded-3xl p-5">
      <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title of today's page..." maxLength={150} className="font-display text-xl" />
      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} aria-label="Category">
        {Object.entries(JOURNAL_CATS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Dear diary..." rows={12}
        className="paper rounded-2xl! font-hand text-2xl leading-8 py-0! pt-0!" style={{ lineHeight: "32px" }} />
      <div className="flex items-center justify-between">
        <span className="text-xs text-cocoa/60">{dirty ? "Unsaved changes" : "All saved"}</span>
        <div className="flex gap-2">
          <button type="button" onClick={cancel} className="rounded-full px-4 py-2 text-sm hover:bg-white/60">Close</button>
          <button disabled={saving} className="flex items-center gap-2 rounded-full bg-rose px-5 py-2 text-sm text-white shadow disabled:opacity-60"><Save size={16} />{saving ? "Saving..." : "Save"}</button>
        </div>
      </div>
    </form>
  );
}
