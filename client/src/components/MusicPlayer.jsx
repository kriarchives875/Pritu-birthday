import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useMusic } from "../context/MusicContext";

function Visualizer({ active }) {
  return (
    <div className="flex h-5 items-end gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <motion.span key={i} className="w-1 rounded-full bg-rose" animate={{ height: active ? [4, 18, 8, 16, 4] : 4 }} transition={{ duration: 0.9 + i * 0.15, repeat: active ? Infinity : 0 }} />
      ))}
    </div>
  );
}

export default function MusicPlayer() {
  const m = useMusic();
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {m.blocked && !m.playing && (
          <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={m.play}
            className="glass max-w-57.5 rounded-2xl px-4 py-3 text-left font-hand text-xl text-cocoa">
            A little melody is waiting for you. Tap to play. 🎵
          </motion.button>
        )}
        {open && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="glass w-64 rounded-3xl p-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0"><p className="truncate font-display text-sm font-bold">{m.song.title}</p><p className="truncate text-xs opacity-70">{m.song.artist}</p></div>
              <Visualizer active={m.playing} />
            </div>
            <div className="mt-3 flex items-center gap-3">
              <button onClick={m.toggle} aria-label={m.playing ? "Pause" : "Play"} className="grid h-10 w-10 place-items-center rounded-full bg-rose text-white shadow">{m.playing ? <Pause size={18} /> : <Play size={18} />}</button>
              <button onClick={m.toggleMute} aria-label={m.muted ? "Unmute" : "Mute"}>{m.muted || m.volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
              <input type="range" min="0" max="1" step="0.01" value={m.muted ? 0 : m.volume} onChange={(e) => m.setVolume(+e.target.value)} aria-label="Volume" className="w-full! border-0! bg-transparent! p-0! accent-rose" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button onClick={() => setOpen((o) => !o)} aria-label="Music player" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="glass relative grid h-14 w-14 place-items-center rounded-full">
        {m.playing && <motion.span className="absolute inset-0 rounded-full border-2 border-rose/60" animate={{ scale: [1, 1.5], opacity: [0.7, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
        <Music size={22} className="text-cocoa" />
      </motion.button>
    </div>
  );
}
