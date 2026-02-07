import { useEffect, useState } from "react";

const Consulting = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 150);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80"
          alt="Consulting Background"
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
        <h1 className="text-5xl font-semibold mb-10">Consulting</h1>

        <p className="text-zinc-200 text-lg leading-relaxed mb-6">
          Consulting is about clarity. It helps organizations make better
          decisions by turning complexity into structured, actionable direction.
        </p>

        <p className="text-zinc-300 max-w-4xl mx-auto leading-relaxed">
          A strong consulting process aligns strategy, execution, and measurement
          to solve real business problems and unlock sustainable growth.
        </p>
      </section>

      {/* WHAT IS CONSULTING */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-indigo-500/60 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.35)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-indigo-400 transition">
            What is Consulting?
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Consulting is the practice of diagnosing challenges, identifying
              opportunities, and guiding organizations toward better outcomes
              through structured analysis and expert insight.
            </p>
            <p>
              Consultants work across strategy, operations, technology, and
              growth—helping leaders make informed decisions in uncertain or
              complex environments.
            </p>
            <p>
              The goal is not just advice, but clarity, alignment, and execution.
            </p>
          </div>
        </div>
      </section>

      {/* CONSULTING AREAS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          Consulting Areas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Business Strategy",
              text:
                "Defines vision, priorities, and competitive positioning. Strategy consulting aligns goals with resources and market realities.",
            },
            {
              title: "Technology Consulting",
              text:
                "Guides digital transformation, system architecture, and tool selection to support scalable and efficient operations.",
            },
            {
              title: "Growth & Marketing",
              text:
                "Focuses on market expansion, customer acquisition, retention strategies, and revenue optimization.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                         transition-all duration-300
                         hover:border-indigo-500/60 hover:bg-zinc-900
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-4 text-center group-hover:text-indigo-400 transition">
                {item.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed text-center">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTING PROCESS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-indigo-500/60 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.35)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-12 group-hover:text-indigo-400 transition">
            Consulting Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Discovery & Diagnosis",
                text:
                  "We analyze the current state, identify pain points, and understand constraints through data, interviews, and observation.",
              },
              {
                title: "Insight & Direction",
                text:
                  "Findings are translated into insights that clarify what matters most and where impact can be achieved.",
              },
              {
                title: "Strategy Design",
                text:
                  "We design structured solutions, roadmaps, and decision frameworks aligned with business goals.",
              },
              {
                title: "Execution Support",
                text:
                  "Consulting does not stop at planning. We support implementation, iteration, and optimization.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group bg-zinc-950/60 border border-zinc-800 rounded-2xl p-8
                           transition-all duration-300
                           hover:border-indigo-500/60 hover:-translate-y-1"
              >
                <h3 className="text-2xl font-semibold mb-4 text-center text-white group-hover:text-indigo-400 transition">
                  {item.title}
                </h3>
                <p className="text-zinc-300 text-center leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CONSULTING MATTERS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-indigo-500/60 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.35)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-indigo-400 transition">
            Why Consulting Matters
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Organizations often struggle not because of lack of effort, but
              because of misalignment, unclear priorities, or fragmented execution.
            </p>
            <p>
              Consulting provides an external perspective—bringing structure,
              experience, and objectivity to critical decisions.
            </p>
            <p>
              It reduces risk, accelerates learning, and helps teams focus on
              initiatives that drive measurable impact.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-40">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-indigo-500/60 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.35)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10 group-hover:text-indigo-400 transition">
            Consulting as a Partnership
          </h2>

          <p className="text-zinc-300 max-w-5xl mx-auto text-center leading-relaxed">
            The best consulting relationships are partnerships. They combine
            insight, execution, and accountability to create long-term value.
            When consulting is done right, it empowers teams to think better,
            move faster, and build with confidence.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Consulting;
