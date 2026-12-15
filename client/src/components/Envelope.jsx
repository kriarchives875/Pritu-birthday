import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Envelope({ label, opened, onClick, big, emoji }) {
  return (
    <motion.button onClick={onClick} aria-label={label}
      whileHover={{ y: -8, rotate: -1.5, scale: 1.04 }} whileTap={{ scale: 0.94 }}
      className={`glass group relative w-full overflow-hidden rounded-2xl ${big ? "aspect-[16/10]" : "aspect-[4/3]"} ${opened ? "opacity-70" : ""}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-warm/80 to-blush/60" />
      <motion.div className="absolute inset-x-0 top-0 h-3/5 origin-top bg-rose/60 [clip-path:polygon(0_0,100%_0,50%_100%)]"
        animate={{ rotateX: opened ? 180 : 0 }} transition={{ duration: 0.5 }} />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-rose text-white shadow-lg ring-2 ring-white/70">
          {emoji ? <span className="text-lg">{emoji}</span> : <Heart size={16} fill="currentColor" />}
        </span>
      </div>
      <span className={`absolute inset-x-2 bottom-1.5 text-center ${big ? "font-hand text-xl leading-tight" : "font-hand text-lg"} text-cocoa`}>{label}</span>
    </motion.button>
  );
}
