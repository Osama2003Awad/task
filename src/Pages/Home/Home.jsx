import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 120);
    return () => clearTimeout(t);
  }, []);

  const reveal = (delay = 0) =>
    `transition-all duration-[1200ms] ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`
      + (delay ? ` [transition-delay:${delay}ms]` : "");

  return (
    <div className="relative bg-zinc-900 text-white overflow-hidden">
      {/* Local animations (NO extra files) */}
      <style>{`
        @keyframes floaty {
          0% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-18px) translateX(10px); }
          100% { transform: translateY(0px) translateX(0px); }
        }
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .floaty { animation: floaty 7s ease-in-out infinite; }
        .floaty2 { animation: floaty 9s ease-in-out infinite; }
        .shimmer {
          background-size: 220% 220%;
          animation: shimmer 6s ease-in-out infinite;
        }
      `}</style>

      {/* Background blobs (same style + more motion) */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse floaty" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse floaty2" />
      <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] bg-emerald-500/10 rounded-full blur-3xl animate-pulse floaty" />

      {/* HERO (same section - enhanced only) */}
      <section className="relative z-10 min-h-[85vh] flex items-center justify-center px-6 pt-10">
        <div className={`max-w-4xl text-center ${reveal(0)}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900/40 mb-8
                          hover:border-blue-500/60 transition">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <p className="text-sm text-zinc-300">
              A modern landing experience — smooth UI, motion, and clarity.
            </p>
          </div>

          <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-6">
            Build digital experiences{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-300 shimmer">
              that actually matter
            </span>
            .
          </h1>

          <p className="text-zinc-300 text-lg md:text-xl mb-10 leading-relaxed max-w-3xl mx-auto">
            A modern platform designed to help you grow, scale, and deliver better products with confidence.
            We focus on performance, structure, and beautiful interfaces that feel premium.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate("/services")}
              className="group bg-blue-600 px-7 py-3.5 rounded-lg font-medium
                         transition-all duration-300
                         hover:bg-blue-700 hover:shadow-[0_0_28px_-10px_rgba(59,130,246,0.75)]
                         hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="inline-flex items-center gap-2">
                Explore Services
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </button>

            <button
              onClick={() => navigate("/about")}
              className="group border border-zinc-700 px-7 py-3.5 rounded-lg
                         text-zinc-200 transition-all duration-300
                         hover:bg-zinc-800 hover:border-zinc-500 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="inline-flex items-center gap-2">
                Learn More
                <span className="opacity-70 group-hover:opacity-100 transition">✦</span>
              </span>
            </button>
          </div>

          {/* quick stats */}
          <div className={`mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 ${reveal(180)}`}>
            {[
              { k: "99.9%", v: "Uptime-ready structure" },
              { k: "Fast", v: "Performance-first UX" },
              { k: "Modern", v: "Clean UI motion" },
            ].map((s, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-zinc-700 bg-zinc-900/30 px-6 py-5
                           transition-all duration-300 hover:bg-zinc-900 hover:border-blue-500/50
                           hover:shadow-[0_0_26px_-12px_rgba(59,130,246,0.45)]"
              >
                <p className="text-2xl font-semibold mb-1 group-hover:text-blue-300 transition">
                  {s.k}
                </p>
                <p className="text-zinc-400 text-sm group-hover:text-zinc-200 transition">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES (same section - keep + enhance only) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${reveal(120)}`}>
          {[
            { title: "Clean Architecture", text: "A scalable structure that keeps your codebase organized." },
            { title: "Performance First", text: "Optimized for speed and smooth user experience." },
            { title: "Modern UI/UX", text: "Thoughtfully designed interfaces with subtle motion." },
          ].map((item, i) => (
            <div
              key={i}
              className="group p-8 rounded-xl bg-zinc-800
                         border border-zinc-700 cursor-pointer
                         transition-all duration-300
                         hover:bg-blue-600/10 hover:border-blue-500/50
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-3
                             transition-colors duration-300
                             group-hover:text-blue-400">
                {item.title}
              </h3>
              <p className="text-zinc-400 text-sm
                            transition-colors duration-300
                            group-hover:text-zinc-200">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* NAV SECTIONS (same section - keep) */}
      <section className="relative z-10 bg-zinc-950 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className={`text-3xl font-semibold text-center mb-12 ${reveal(120)}`}>
            Navigate the platform
          </h2>

          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${reveal(220)}`}>
            <div
              onClick={() => navigate("/about")}
              className="group cursor-pointer p-8 rounded-xl bg-zinc-900
                         border border-zinc-700
                         transition-all duration-300
                         hover:bg-blue-600/10 hover:border-blue-500/60
                         hover:-translate-y-1"
            >
              <h4 className="text-lg font-medium mb-2 transition-colors duration-300 group-hover:text-blue-400">
                About
              </h4>
              <p className="text-zinc-400 text-sm transition-colors duration-300 group-hover:text-zinc-200">
                Learn more about our vision and values.
              </p>
            </div>

            <div
              onClick={() => navigate("/services")}
              className="group cursor-pointer p-8 rounded-xl bg-zinc-900
                         border border-zinc-700
                         transition-all duration-300
                         hover:bg-green-600/10 hover:border-green-500/60
                         hover:-translate-y-1"
            >
              <h4 className="text-lg font-medium mb-2 transition-colors duration-300 group-hover:text-green-400">
                Services
              </h4>
              <p className="text-zinc-400 text-sm transition-colors duration-300 group-hover:text-zinc-200">
                Explore what we can build for you.
              </p>
            </div>

            <div
              onClick={() => navigate("/contact")}
              className="group cursor-pointer p-8 rounded-xl bg-zinc-900
                         border border-zinc-700
                         transition-all duration-300
                         hover:bg-purple-600/10 hover:border-purple-500/60
                         hover:-translate-y-1"
            >
              <h4 className="text-lg font-medium mb-2 transition-colors duration-300 group-hover:text-purple-400">
                Contact
              </h4>
              <p className="text-zinc-400 text-sm transition-colors duration-300 group-hover:text-zinc-200">
                Get in touch and start the conversation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ ADDITIONS BELOW (same style) */}

      {/* WHY US */}
      <section className="relative z-10 py-24 px-6">
        <div className={`max-w-7xl mx-auto ${reveal(140)}`}>
          <h2 className="text-4xl font-semibold text-center mb-6">
            Why this landing feels premium
          </h2>
          <p className="text-zinc-400 text-center max-w-3xl mx-auto leading-relaxed mb-14">
            We don’t just create pages — we build experiences. Clear structure, clean motion,
            readable typography, and components that feel consistent everywhere.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                title: "Design System Mindset",
                text:
                  "Consistent spacing, typography hierarchy, and reusable UI rules. Your project stays clean as it grows.",
                color: "hover:border-blue-500/60 hover:bg-blue-600/10",
                glow: "hover:shadow-[0_0_34px_-14px_rgba(59,130,246,0.55)]",
              },
              {
                title: "Motion that helps UX",
                text:
                  "Subtle motion isn’t decoration. It guides attention, improves feedback, and makes interactions feel alive.",
                color: "hover:border-purple-500/60 hover:bg-purple-600/10",
                glow: "hover:shadow-[0_0_34px_-14px_rgba(168,85,247,0.55)]",
              },
              {
                title: "Performance-friendly UI",
                text:
                  "Fast pages with simple components, optimized layout, and smooth transitions. No heavy libraries needed.",
                color: "hover:border-emerald-500/60 hover:bg-emerald-600/10",
                glow: "hover:shadow-[0_0_34px_-14px_rgba(16,185,129,0.55)]",
              },
              {
                title: "Scalable structure",
                text:
                  "Routes, pages, and sections stay organized. Adding new features doesn’t break old ones.",
                color: "hover:border-amber-500/60 hover:bg-amber-600/10",
                glow: "hover:shadow-[0_0_34px_-14px_rgba(245,158,11,0.55)]",
              },
            ].map((c, i) => (
              <div
                key={i}
                className={`group rounded-2xl border border-zinc-700 bg-zinc-800/60 p-10
                            transition-all duration-300 hover:-translate-y-1
                            ${c.color} ${c.glow}`}
              >
                <h3 className="text-2xl font-semibold mb-4 transition-colors duration-300 group-hover:text-white">
                  {c.title}
                </h3>
                <p className="text-zinc-300 leading-relaxed transition-colors duration-300 group-hover:text-zinc-200">
                  {c.text}
                </p>
                <div className="mt-6 text-sm text-zinc-400 group-hover:text-zinc-300 transition">
                  Hover me to see the polish ✦
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative z-10 bg-zinc-950 py-24 px-6">
        <div className={`max-w-7xl mx-auto ${reveal(160)}`}>
          <h2 className="text-4xl font-semibold text-center mb-6">How we work</h2>
          <p className="text-zinc-400 text-center max-w-3xl mx-auto leading-relaxed mb-14">
            A simple process that stays powerful even when the project becomes complex.
            Each step makes the next one easier.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { t: "Discover", d: "We understand your goals, audience, and constraints." },
              { t: "Design", d: "We define layouts, system rules, and UI consistency." },
              { t: "Build", d: "We implement components with clean structure and motion." },
              { t: "Refine", d: "We polish performance, UX details, and final delivery." },
            ].map((s, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-zinc-700 bg-zinc-900 p-8
                           transition-all duration-300 hover:-translate-y-1
                           hover:border-blue-500/50 hover:bg-blue-600/10"
              >
                <div className="text-sm text-zinc-400 mb-2">Step {i + 1}</div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-300 transition">
                  {s.t}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-200 transition">
                  {s.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWCASE / CASE STUDIES */}
      <section className="relative z-10 py-24 px-6">
        <div className={`max-w-7xl mx-auto ${reveal(180)}`}>
          <h2 className="text-4xl font-semibold text-center mb-6">Showcase</h2>
          <p className="text-zinc-400 text-center max-w-3xl mx-auto leading-relaxed mb-14">
            Examples of what “clean UI + strong structure” looks like. Each card feels interactive,
            with hover motion and readable layout.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
                title: "Product Landing",
                text:
                  "High-conversion landing with strong hierarchy, CTA focus, and premium motion details.",
                badge: "UI / Growth",
              },
              {
                img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
                title: "Analytics Dashboard",
                text:
                  "Readable data views, smooth layouts, and scalable components with performance in mind.",
                badge: "Data / UX",
              },
              {
                img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
                title: "Brand Website",
                text:
                  "Elegant branding with consistent system and interactive sections that feel alive.",
                badge: "Brand / Web",
              },
            ].map((p, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-zinc-700 bg-zinc-800/60 overflow-hidden
                           transition-all duration-300 hover:-translate-y-1
                           hover:border-purple-500/50 hover:shadow-[0_0_34px_-14px_rgba(168,85,247,0.45)]"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-7">
                  <div className="text-xs inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-700 bg-zinc-900/40 text-zinc-300 mb-4">
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                    {p.badge}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-purple-300 transition">
                    {p.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-200 transition">
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigate("/services")}
              className="group border border-zinc-700 px-8 py-3 rounded-lg text-zinc-200
                         transition-all duration-300 hover:bg-zinc-800 hover:border-zinc-500"
            >
              See all services <span className="group-hover:translate-x-1 inline-block transition-transform">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 bg-zinc-950 py-24 px-6">
        <div className={`max-w-5xl mx-auto ${reveal(200)}`}>
          <h2 className="text-4xl font-semibold text-center mb-6">FAQ</h2>
          <p className="text-zinc-400 text-center leading-relaxed mb-14">
            Short answers — clear and direct — with the same polished UI.
          </p>

          <div className="space-y-6">
            {[
              {
                q: "Do you change my style?",
                a: "No. We keep the same design language and only enhance it: more sections, more depth, better motion.",
              },
              {
                q: "Is the animation heavy?",
                a: "No. We use lightweight transitions and subtle motion that feels professional without performance issues.",
              },
              {
                q: "Can I add more pages later?",
                a: "Yes. The structure is scalable. You can add pages and routes without breaking existing screens.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-zinc-700 bg-zinc-900 p-7
                           transition-all duration-300 hover:bg-blue-600/10 hover:border-blue-500/50"
              >
                <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-300 transition">
                  {f.q}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-200 transition">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT BOTTOM SECTION (your original — enhanced only) */}
      <section className="relative z-10 py-24 px-6">
        <div className={`max-w-4xl mx-auto text-center ${reveal(220)}`}>
          <h2 className="text-4xl font-semibold mb-4">
            Ready to talk?
          </h2>
          <p className="text-zinc-400 mb-10 leading-relaxed">
            We’d love to hear from you. Let’s build something great together — with a clean structure and premium motion.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="group bg-purple-600 px-8 py-4 rounded-lg font-medium
                       transition-all duration-300
                       hover:bg-purple-700 hover:shadow-[0_0_28px_-10px_rgba(168,85,247,0.75)]
                       hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="inline-flex items-center gap-2">
              Contact Us
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>

          <div className="mt-10 text-sm text-zinc-500">
            Tip: Hover on cards & buttons — you’ll feel the motion ✦
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
