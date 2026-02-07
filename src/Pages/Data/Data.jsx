import { useEffect, useState } from "react";

const Data = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 150);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80"
          alt="Data Analysis Background"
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
          Data Analysis
        </h1>

        <p className="text-zinc-200 text-lg leading-relaxed mb-6">
          Data Analysis is the foundation of modern decision-making. It enables
          organizations to transform raw numbers into valuable knowledge that
          drives growth, efficiency, and innovation.
        </p>

        <p className="text-zinc-300 max-w-4xl mx-auto leading-relaxed">
          In a world driven by information, data analysis helps businesses
          understand what is happening today, why it happened, and what is
          likely to happen next.
        </p>
      </section>

      {/* WHAT IS DATA ANALYSIS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-emerald-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.4)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-emerald-400 transition">
            What is Data Analysis?
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Data analysis is the systematic process of inspecting, cleaning,
              transforming, and modeling data to discover useful information,
              draw conclusions, and support decision-making.
            </p>

            <p>
              It combines statistical techniques, programming skills, and
              business understanding to turn complex datasets into meaningful
              insights that can guide strategic actions.
            </p>

            <p>
              Without data analysis, organizations risk making decisions based
              on assumptions rather than evidence, leading to inefficiencies
              and missed opportunities.
            </p>

            <p>
              Effective data analysis helps reduce uncertainty, improve
              performance, and create a culture of accountability and
              transparency across teams.
            </p>
          </div>
        </div>
      </section>

      {/* TYPES OF DATA ANALYSIS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          Types of Data Analysis
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Descriptive Analysis",
              text: "Descriptive analysis focuses on understanding what has already happened by summarizing historical data through dashboards, charts, and reports. It provides clarity and context by answering questions like: What happened? When did it happen? How often does it occur?"
            },
            {
              title: "Diagnostic Analysis",
              text: "Diagnostic analysis goes deeper by exploring why something happened. It identifies patterns, correlations, and root causes by comparing datasets and analyzing relationships between variables."
            },
            {
              title: "Predictive Analysis",
              text: "Predictive analysis uses historical data, statistical models, and machine learning algorithms to forecast future outcomes. It helps organizations anticipate trends, reduce risk, and plan proactively."
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                         transition-all duration-300
                         hover:border-emerald-500/70 hover:bg-zinc-900
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-4 text-center
                             group-hover:text-emerald-400 transition">
                {item.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed text-center">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DATA VS DECISIONS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          Data and Decision Making
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                          transition-all duration-300
                          hover:border-emerald-500/70 hover:bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1523952578875-e6bb18b26645?auto=format&fit=crop&w=1200&q=80"
              alt="Traditional Decisions"
              className="rounded-xl mb-6 border border-zinc-800
                         transition-transform duration-300
                         group-hover:scale-105"
            />

            <h3 className="text-2xl font-semibold mb-4 text-center
                           group-hover:text-emerald-400 transition">
              Traditional Decisions
            </h3>

            <p className="text-zinc-300 text-center leading-relaxed">
              Decisions based on intuition or limited data can be influenced by
              bias, incomplete information, and personal judgment, leading to
              inconsistent results.
            </p>

            <p className="text-zinc-400 text-center leading-relaxed mt-4">
              While experience is valuable, relying solely on instinct can
              expose organizations to unnecessary risks and missed insights.
            </p>
          </div>

          <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                          transition-all duration-300
                          hover:border-emerald-500/70 hover:bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80"
              alt="Data Driven Decisions"
              className="rounded-xl mb-6 border border-zinc-800
                         transition-transform duration-300
                         group-hover:scale-105"
            />

            <h3 className="text-2xl font-semibold mb-4 text-center
                           group-hover:text-emerald-400 transition">
              Data-Driven Decisions
            </h3>

            <p className="text-zinc-300 text-center leading-relaxed">
              Data-driven decision-making relies on facts, metrics, and analysis
              rather than assumptions, resulting in more accurate and reliable
              outcomes.
            </p>

            <p className="text-zinc-400 text-center leading-relaxed mt-4">
              Organizations that embrace data-driven cultures are better
              equipped to adapt to change and outperform competitors.
            </p>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-emerald-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.4)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-emerald-400 transition">
            Data Analysis Tools & Techniques
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Data analysts use a combination of tools such as SQL, Python,
              spreadsheets, and visualization platforms to clean, analyze, and
              present data effectively.
            </p>

            <p>
              Advanced analytics tools enable automation, real-time dashboards,
              and predictive modeling, allowing organizations to respond faster
              to changing conditions.
            </p>

            <p>
              Choosing the right tools depends on data complexity, business
              goals, and the scale of operations.
            </p>
          </div>
        </div>
      </section>

      {/* FUTURE */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-40">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-emerald-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.4)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-emerald-400 transition">
            The Future of Data Analysis
          </h2>

          <p className="text-zinc-300 max-w-5xl mx-auto text-center leading-relaxed">
            The future of data analysis lies in automation, artificial
            intelligence, and real-time insights. Organizations that invest in
            data capabilities today will shape tomorrow’s innovations and
            competitive landscapes.
          </p>
        </div>
      </section>

    </div>
  );
};

export default Data;
