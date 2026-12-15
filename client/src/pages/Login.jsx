import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { errMsg } from "../services/api";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const { user, login } = useAuth();
  const nav = useNavigate(), loc = useLocation(), toast = useToast();
  const [f, setF] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to={loc.state?.from || "/dashboard"} replace />;
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await login(f.email, f.password); toast("Welcome back 🌸"); nav(loc.state?.from || "/dashboard", { replace: true }); }
    catch (err) { toast(errMsg(err), "error"); } finally { setBusy(false); }
  };
  return (
    <motion.form onSubmit={submit} initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="glass mx-auto mt-6 flex max-w-sm flex-col gap-3 rounded-3xl p-7">
      <div className="text-center"><div className="text-4xl">🔐</div><h1 className="font-display text-2xl font-bold">Your Little Corner</h1><p className="font-serif italic">Log in to open your private space.</p></div>
      <input type="email" required autoComplete="email" placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <input type="password" required autoComplete="current-password" placeholder="Password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      <button disabled={busy} className="flex items-center justify-center gap-2 rounded-full bg-rose py-2.5 text-white shadow disabled:opacity-60"><LogIn size={16} />{busy ? "Opening..." : "Log in"}</button>
    </motion.form>
  );
}
