import { motion } from "framer-motion";
export default function Polaroid({ img, caption, tag, index = 0, onClick }) {
  const rot = [-4, 3, -2, 5, -5, 2][index % 6];
  return (
    <motion.figure initial={{ opacity: 0, y: 30, rotate: rot }} whileInView={{ opacity: 1, y: 0, rotate: rot }} viewport={{ once: true }}
      whileHover={{ rotate: 0, scale: 1.06, zIndex: 10 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}
      onClick={onClick} className="mb-6 inline-block w-full cursor-pointer break-inside-avoid rounded-md bg-white p-3 pb-4 shadow-xl shadow-rose/20">
      <img src={img} alt={caption} loading="lazy" className="aspect-square w-full rounded-sm object-cover" />
      <figcaption className="mt-3 text-center font-hand text-xl text-cocoa">{caption}</figcaption>
      {tag && <span className="mt-1 block text-center text-[10px] uppercase tracking-widest text-rose">{tag}</span>}
    </motion.figure>
  );
}
