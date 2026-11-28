import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";
import Resume from "./pages/Resume";
import SignIn from "./pages/SignIn";
import Intake from "./pages/Intake";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// The public pages are served by the Framer site (see vercel.json). When the app links to one of them,
// do a full page load so Vercel hands the request to Framer instead of rendering inside this app.
function ToFramer() {
  useEffect(() => {
    if (!import.meta.env.DEV) window.location.replace(window.location.pathname + window.location.search + window.location.hash);
  }, []);
  if (!import.meta.env.DEV) return null;
  return (
    <div style={{ padding: 48, textAlign: "center" }}>
      This page is served by the Framer site in production:{" "}
      <a href={"https://jroybaldev.framer.website" + window.location.pathname}>open it on Framer</a>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const stored = localStorage.getItem("theme");

    if (!stored) {
      if (darkQuery.matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      const listener = (e: MediaQueryListEvent) => {
        if (!localStorage.getItem("theme")) {
          document.documentElement.classList.toggle("dark", e.matches);
        }
      };
      darkQuery.addEventListener("change", listener);
      return () => darkQuery.removeEventListener("change", listener);
    }
  }, []);

  return (
    <div className="select-none">
      {!isDashboard && <Navbar />}
      <main className="">
        <Routes>
          {/* The public site lives in Framer; these paths hand off to it */}
          <Route path="/" element={<ToFramer />} />
          <Route path="/projects" element={<ToFramer />} />
          <Route path="/experience" element={<ToFramer />} />
          <Route path="/about" element={<ToFramer />} />
          <Route path="/contact" element={<ToFramer />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/intake" element={<Intake />} />
          <Route path="/signin" element={<SignIn />} />
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isDashboard && <Footer />}
    </div>
  );
}
