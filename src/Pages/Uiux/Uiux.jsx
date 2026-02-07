import { useEffect, useState } from "react";

const Uiux = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 150);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1600&q=80"
          alt="UI UX Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-zinc-950/90" />
      </div>

      {/* HERO */}
      <section
        className={`relative z-10 max-w-5xl mx-auto px-6 pt-36 pb-32 text-center
        transition-all duration-[1200ms]
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h1 className="text-5xl font-semibold mb-10">
          UI / UX Design
        </h1>

        <p className="text-zinc-200 text-lg leading-relaxed mb-6">
          UI / UX Design is the process of creating digital products that are
          intuitive, efficient, and enjoyable to use.
        </p>

        <p className="text-zinc-300 max-w-4xl mx-auto leading-relaxed">
          It combines visual design principles with deep user understanding to
          deliver meaningful and accessible experiences.
        </p>
      </section>

      {/* WHAT IS UI UX */}
      <section
        className={`relative z-10 max-w-6xl mx-auto px-6 pb-32
        transition-all duration-[1200ms] delay-200
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div
            className="group bg-zinc-900/70 border border-zinc-800 rounded-2xl p-10
                       transition-all duration-300
                       hover:border-indigo-500/60 hover:bg-zinc-900
                       hover:-translate-y-1"
          >
            <p className="text-zinc-300 leading-relaxed mb-4
                          group-hover:text-zinc-100 transition">
              <span className="font-semibold text-white group-hover:text-indigo-400 transition">
                User Interface (UI)
              </span>{" "}
              focuses on the visual layer of a product such as layouts, colors,
              typography, and interactive elements.
            </p>

            <p className="text-zinc-300 leading-relaxed
                          group-hover:text-zinc-100 transition">
              <span className="font-semibold text-white group-hover:text-indigo-400 transition">
                User Experience (UX)
              </span>{" "}
              focuses on how users feel when interacting with a product by
              reducing friction and optimizing flows.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80"
            className="rounded-2xl border border-zinc-800
                       transition-transform duration-300 hover:scale-[1.02]"
            alt="UI UX Explanation"
          />
        </div>
      </section>

      {/* WHY UI UX MATTERS */}
      <section
        className={`relative z-10 max-w-7xl mx-auto px-6 pb-32
        transition-all duration-[1200ms] delay-400
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl font-medium text-center mb-16">
          Why UI / UX Matters
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Clarity & Usability",
              text: "Clear interfaces reduce confusion and allow users to complete tasks confidently."
            },
            {
              title: "User Engagement",
              text: "Smooth experiences increase interaction time and satisfaction."
            },
            {
              title: "Business Growth",
              text: "Strong UX directly impacts conversion, trust, and retention."
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-2xl p-10
                         transition-all duration-300
                         hover:border-indigo-500/60 hover:bg-zinc-900
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-4 text-white
                             group-hover:text-indigo-400 transition">
                {item.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed
                            group-hover:text-zinc-100 transition">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section
        className={`relative z-10 max-w-7xl mx-auto px-6 pb-32
        transition-all duration-[1200ms] delay-600
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl font-medium text-center mb-16">
          UI / UX Skills & Tools
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Design Skills",
              text: "Typography, color theory, spacing, accessibility, and layout systems."
            },
            {
              title: "UX Skills",
              text: "User research, personas, journeys, and usability testing."
            },
            {
              title: "Tools",
              text: "Figma, Adobe XD, Sketch, and modern prototyping tools."
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-2xl p-10
                         transition-all duration-300
                         hover:border-indigo-500/60 hover:bg-zinc-900
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-4
                             group-hover:text-indigo-400 transition">
                {item.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed
                            group-hover:text-zinc-100 transition">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* VISUAL SHOWCASE */}
      <section
        className={`relative z-10 max-w-7xl mx-auto px-6 pb-40
        transition-all duration-[1200ms] delay-800
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl font-medium text-center mb-10">
          Visual Direction
        </h2>

        <p className="text-zinc-300 max-w-4xl mx-auto text-center mb-14">
          Interfaces designed with hierarchy, balance, and clarity in mind.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <img
            src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80"
            className="rounded-2xl border border-zinc-800
                       transition-transform duration-300 hover:scale-[1.03]"
            alt="UI Example"
          />
          <img
            src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80"
            className="rounded-2xl border border-zinc-800
                       transition-transform duration-300 hover:scale-[1.03]"
            alt="UX Example"
          />
        </div>
      </section>

    </div>
  );
};

export default Uiux;
