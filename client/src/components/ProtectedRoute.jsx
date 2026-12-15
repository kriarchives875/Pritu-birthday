import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) return <div className="glass h-48 animate-pulse rounded-3xl" />;
  return user ? <Outlet /> : <Navigate to="/login" state={{ from: loc.pathname }} replace />;
}
