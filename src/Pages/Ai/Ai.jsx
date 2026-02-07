import { useEffect, useState } from "react";

const AI = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 150);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80"
          alt="AI Background"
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
          Artificial Intelligence
        </h1>

        <p className="text-zinc-200 text-lg leading-relaxed mb-6">
          Artificial Intelligence (AI) represents the ability of machines and
          software systems to mimic human intelligence, enabling them to learn,
          reason, analyze patterns, and make decisions.
        </p>

        <p className="text-zinc-300 max-w-4xl mx-auto leading-relaxed">
          AI technologies are reshaping how businesses operate by automating
          complex processes, enhancing efficiency, and providing deeper insights
          through data-driven intelligence.
        </p>
      </section>

      {/* WHAT IS AI */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-purple-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.4)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-purple-400 transition">
            What is Artificial Intelligence?
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              Artificial Intelligence refers to computer systems designed to
              perform tasks that traditionally require human intelligence.
              These tasks include learning from experience, understanding
              language, recognizing images, and solving complex problems.
            </p>

            <p>
              Unlike traditional software that follows predefined rules, AI
              systems adapt and improve over time by analyzing data and
              identifying patterns.
            </p>

            <p>
              AI plays a crucial role in modern technology, powering applications
              such as recommendation engines, virtual assistants, fraud detection
              systems, and autonomous vehicles.
            </p>
          </div>
        </div>
      </section>

      {/* TYPES OF AI */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          Types of Artificial Intelligence
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Narrow AI",
              text: "Narrow AI is designed to perform a specific task efficiently, such as voice assistants, recommendation engines, and image recognition systems."
            },
            {
              title: "General AI",
              text: "General AI represents a theoretical form of intelligence capable of performing any intellectual task a human can do."
            },
            {
              title: "Machine Learning",
              text: "Machine Learning enables systems to learn from data without explicit programming, improving accuracy and performance over time."
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                         transition-all duration-300
                         hover:border-purple-500/70 hover:bg-zinc-900
                         hover:-translate-y-1"
            >
              <h3 className="text-xl font-semibold mb-4 text-center
                             group-hover:text-purple-400 transition">
                {item.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed text-center">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI VS HUMAN */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          AI vs Human Intelligence
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                          transition-all duration-300
                          hover:border-purple-500/70 hover:bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=1200&q=80"
              alt="Human Intelligence"
              className="rounded-xl mb-6 border border-zinc-800
                         transition-transform duration-300
                         group-hover:scale-105"
            />

            <h3 className="text-2xl font-semibold mb-4 text-center
                           group-hover:text-purple-400 transition">
              Human Intelligence
            </h3>

            <p className="text-zinc-300 text-center leading-relaxed">
              Human intelligence is characterized by creativity, emotional
              understanding, intuition, and the ability to reason in unfamiliar
              situations using limited information.
            </p>
          </div>

          <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                          transition-all duration-300
                          hover:border-purple-500/70 hover:bg-zinc-900">
            <img
              src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1200&q=80"
              alt="Artificial Intelligence"
              className="rounded-xl mb-6 border border-zinc-800
                         transition-transform duration-300
                         group-hover:scale-105"
            />

            <h3 className="text-2xl font-semibold mb-4 text-center
                           group-hover:text-purple-400 transition">
              Artificial Intelligence
            </h3>

            <p className="text-zinc-300 text-center leading-relaxed">
              AI systems process massive datasets with speed and consistency,
              excelling at pattern recognition, automation, and data-driven
              decision-making.
            </p>
          </div>
        </div>
      </section>

      {/* REAL WORLD APPLICATIONS */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-purple-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.4)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-purple-400 transition">
            Real-World AI Applications
          </h2>

          <div className="space-y-6 text-zinc-300 max-w-5xl mx-auto leading-relaxed text-center">
            <p>
              AI is widely used in healthcare, finance, marketing, manufacturing,
              and customer service to automate workflows and predict outcomes.
            </p>

            <p>
              Intelligent systems help organizations reduce costs, improve
              accuracy, and deliver personalized user experiences at scale.
            </p>
          </div>
        </div>
      </section>

      {/* FUTURE */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-40">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-purple-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.4)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-purple-400 transition">
            The Future of Artificial Intelligence
          </h2>

          <p className="text-zinc-300 max-w-5xl mx-auto text-center leading-relaxed">
            The future of AI focuses on ethical development, explainable models,
            and collaboration between humans and intelligent systems to enhance
            productivity and creativity.
          </p>
        </div>
      </section>

    </div>
  );
};

export default AI;
