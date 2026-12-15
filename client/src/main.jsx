import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

// Providers (and the single <audio>) live ABOVE the router, so music never restarts on navigation.
createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <ToastProvider>
        <App />
    </ToastProvider>
  </AuthProvider>
);
