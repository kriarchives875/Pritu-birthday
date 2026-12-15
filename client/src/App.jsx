import { useEffect } from "react";
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Reasons from "./pages/Reasons";
import Museum from "./pages/Museum";
import OpenWhen from "./pages/OpenWhen";
import BirthdayQuiz from "./pages/BirthdayQuiz";
import Wishes from "./pages/Wishes";
import BirthdayLetter from "./pages/BirthdayLetter";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Journal from "./pages/Journal";
import Wishlist from "./pages/Wishlist";
import MyBucketList from "./pages/MyBucketList";
import MoodTracker from "./pages/MoodTracker";
import TimeCapsule from "./pages/TimeCapsule";

// Root layout: MusicPlayer sits OUTSIDE <Outlet/>, so it is never unmounted on navigation.
function Root() {
  const { pathname } = useLocation();
  const landing = pathname === "/";
  useEffect(() => {
  window.scrollTo(0, 0);
}, [pathname]);
  return (
    <>
      <Background />
      {!landing && <Navbar />}
      <main className={landing ? "" : "mx-auto max-w-5xl px-4 pb-28 pt-24 lg:ml-64 lg:pt-10 xl:mx-auto xl:pl-64"}>
        <motion.div key={pathname} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <Outlet />
        </motion.div>
      </main>
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "reasons", element: <Reasons /> },
      { path: "museum", element: <Museum /> },
      { path: "open-when", element: <OpenWhen /> },
      { path: "quiz", element: <BirthdayQuiz /> },
      { path: "wishes", element: <Wishes /> },
      { path: "letter", element: <BirthdayLetter /> },
      { path: "login", element: <Login /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "dashboard", element: <Dashboard /> },
          { path: "journal", element: <Journal /> },
          { path: "wishlist", element: <Wishlist /> },
          { path: "bucket-list", element: <MyBucketList /> },
          { path: "moods", element: <MoodTracker /> },
          { path: "time-capsule", element: <TimeCapsule /> },
        ],
      },
      { path: "*", element: <div className="glass rounded-3xl p-10 text-center font-serif text-2xl italic">This little corner doesn't exist yet 🌸</div> },
    ],
  },
]);

export default function App() { return <RouterProvider router={router} />; }
