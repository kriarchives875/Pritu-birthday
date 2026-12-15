import { useState } from "react";
import Envelope from "../components/Envelope";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { letters } from "../data/letters";

export default function OpenWhen() {
  const [sel, setSel] = useState(null);
  const [seen, setSeen] = useState(new Set());
  return (
    <>
      <PageHeader title="Little Letters for Different Days" sub="Keep these for when you need them." emoji="💌" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {letters.map((l, i) => <Envelope key={i} big emoji={l.emoji} label={l.title} opened={seen.has(l.id)} onClick={() => { setSel(l); setSeen((s) => new Set(s).add(l.id)); }} />)}
      </div>
      <Modal open={!!sel} onClose={() => setSel(null)} paper wide>
        {sel && (<div className="pt-4"><h2 className="font-display text-xl font-bold">{sel.emoji} {sel.title}</h2><p className="mt-4 whitespace-pre-line font-hand text-2xl leading-8">{sel.body}</p></div>)}
      </Modal>
    </>
  );
}
