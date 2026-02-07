import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const NotFound = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden flex items-center justify-center px-6">

      {/* Background effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div
        className={`relative z-10 max-w-lg w-full text-center
        transition-all duration-[1200ms]
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        {/* Card */}
        <div
          className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                     transition-all duration-300
                     hover:border-purple-500/60 hover:bg-zinc-900
                     hover:shadow-[0_0_40px_-12px_rgba(168,85,247,0.45)]"
        >
          <div className="mb-8">
            <span className="inline-flex items-center justify-center
                             w-20 h-20 rounded-full
                             bg-purple-600/20 border border-purple-500/40
                             text-purple-400 text-4xl font-bold">
              404
            </span>
          </div>

          <h1 className="text-3xl font-semibold mb-4 group-hover:text-purple-300 transition">
            Page Not Found
          </h1>

          <p className="text-zinc-400 leading-relaxed mb-10">
            The page you’re trying to access doesn’t exist or may have been
            moved. Don’t worry — let’s get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/")}
              className="group bg-purple-600 px-6 py-3 rounded-lg font-medium
                         transition-all duration-300
                         hover:bg-purple-700 hover:-translate-y-0.5
                         hover:shadow-[0_0_26px_-10px_rgba(168,85,247,0.75)]"
            >
              <span className="inline-flex items-center gap-2">
                Go Home
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </button>

            <button
              onClick={() => navigate("/services")}
              className="group border border-zinc-700 px-6 py-3 rounded-lg
                         text-zinc-200 transition-all duration-300
                         hover:bg-zinc-800 hover:border-zinc-500 hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center gap-2">
                View Services
                <span className="opacity-70 group-hover:opacity-100 transition">✦</span>
              </span>
            </button>
          </div>
        </div>

        {/* Hint */}
        <p className="mt-10 text-sm text-zinc-500">
          Tip: Check the URL or use the navigation to explore the platform.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
