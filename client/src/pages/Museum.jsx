import { useState } from "react";
import { motion } from "framer-motion";
import Polaroid from "../components/Polaroid";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { memories } from "../data/memories";

export default function Museum() {
  const [sel, setSel] = useState(null);
  return (
    <>
      <PageHeader title="The Museum of You" sub="A tiny gallery of moments, jokes and things that remind me of you." emoji="🖼️" />
      <div className="columns-2 gap-6 px-2 md:columns-3">
        {memories.map((m, i) => <Polaroid key={i} {...m} index={i} onClick={() => setSel(m)} />)}
      </div>
      <Modal open={!!sel} onClose={() => setSel(null)} wide>
        {sel && (
          <motion.figure initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-md bg-white p-3 pb-6 text-center">
            <img src={sel.img} alt={sel.caption} className="max-h-[60vh] w-full rounded-sm object-cover" />
            <figcaption className="mt-4 font-hand text-3xl">{sel.caption}</figcaption>
            <span className="text-xs uppercase tracking-widest text-rose">{sel.tag}</span>
          </motion.figure>
        )}
      </Modal>
    </>
  );
}
