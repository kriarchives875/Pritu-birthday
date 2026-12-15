import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import { config } from "../data/config";

const Ctx = createContext(null);
export const useMusic = () => useContext(Ctx);

const KEY = "lw-music";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const prefs = useRef(load());
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [volume, setVolumeState] = useState(prefs.current.volume ?? 0.5);
  const [muted, setMuted] = useState(prefs.current.muted ?? false);

  const save = (patch) => { prefs.current = { ...prefs.current, ...patch }; localStorage.setItem(KEY, JSON.stringify(prefs.current)); };

  const play = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.play().then(() => { setBlocked(false); save({ wantPlay: true }); }).catch(() => setBlocked(true));
  }, []);
  const pause = useCallback(() => { audioRef.current?.pause(); save({ wantPlay: false }); }, []);
  const toggle = useCallback(() => (audioRef.current?.paused ? play() : pause()), [play, pause]);
  const setVolume = (v) => { setVolumeState(v); save({ volume: v }); if (v > 0) { setMuted(false); save({ muted: false }); } };
  const toggleMute = () => { setMuted((m) => { save({ muted: !m }); return !m; }); };

  useEffect(() => { if (audioRef.current) { audioRef.current.volume = volume; audioRef.current.muted = muted; } }, [volume, muted]);

  // If she was listening last time, try to resume. Browsers may refuse -> show the friendly prompt.
  useEffect(() => { if (prefs.current.wantPlay) play(); }, [play]);

  return (
    <Ctx.Provider value={{ playing, blocked, volume, muted, play, pause, toggle, setVolume, toggleMute, song: config.song }}>
      <audio ref={audioRef} src={config.song.src} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {children}
    </Ctx.Provider>
  );
}
