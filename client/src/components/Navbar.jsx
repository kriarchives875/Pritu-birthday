import { useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BookHeart, Camera, Flower2, Gift, Heart, Hourglass, LayoutDashboard, ListChecks, Lock, LogIn, LogOut, Mail, Menu, ScrollText, Smile, Sparkles, Star, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const pub = [["/", "Home", Flower2], ["/reasons", "25 Reasons", Heart], ["/museum", "Museum of You", Camera], ["/open-when", "Open When...", Mail], ["/quiz", "Birthday Quiz", Sparkles], ["/wishes", "25 Wishes", Star], ["/letter", "A Letter for You", ScrollText]];
const priv = [["/dashboard", "My Corner", LayoutDashboard], ["/journal", "Little Journal", BookHeart], ["/wishlist", "My Wishlist", Gift], ["/bucket-list", "Bucket List", ListChecks], ["/moods", "Mood Calendar", Smile], ["/time-capsule", "Time Capsule", Hourglass]];

function Links({ onClick }) {
  const { user, logout } = useAuth();
  const item = ([to, label, Icon], lock) => (
    <NavLink key={to} to={to} end={to === "/"} onClick={onClick}
      className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition ${isActive ? "bg-white/80 font-medium shadow" : "hover:bg-white/50"}`}>
      <Icon size={18} />{label}{lock && <Lock size={12} className="ml-auto opacity-50" />}
    </NavLink>
  );
  return (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
      <p className="px-4 pb-1 pt-2 text-[10px] uppercase tracking-widest text-cocoa/50">Your birthday</p>
      {pub.map((i) => item(i))}
      <p className="px-4 pb-1 pt-4 text-[10px] uppercase tracking-widest text-cocoa/50">Your little corner</p>
      {priv.map((i) => item(i, !user))}
      <div className="mt-auto pt-4">
        {user ? (
          <button onClick={() => { logout(); onClick?.(); }} className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm hover:bg-white/50"><LogOut size={18} />Log out ({user.name.split(" ")[0]})</button>
        ) : (
          <NavLink to="/login" onClick={onClick} className="flex items-center gap-3 rounded-2xl bg-rose px-4 py-2.5 text-sm text-white"><LogIn size={18} />Log in</NavLink>
        )}
      </div>
    </nav>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="glass fixed inset-y-3 left-3 z-30 hidden w-60 flex-col rounded-3xl p-4 lg:flex">
        <p className="px-2 pb-2 font-display text-lg font-bold">A Little World ✨</p>
        <Links />
      </aside>
      <header className="glass fixed inset-x-3 top-3 z-30 flex items-center justify-between rounded-2xl px-4 py-2.5 lg:hidden">
        <p className="font-display font-bold">A Little World ✨</p>
        <button onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-cocoa/30 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div className="glass absolute inset-y-3 right-3 flex w-72 flex-col rounded-3xl bg-white/70 p-4" initial={{ x: 320 }} animate={{ x: 0 }} exit={{ x: 320 }} transition={{ type: "spring", damping: 26 }} onClick={(e) => e.stopPropagation()}>
              <button className="mb-2 self-end" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
              <Links onClick={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
