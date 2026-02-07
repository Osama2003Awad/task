import { useEffect, useState } from "react";

const Web = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 150);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80"
          alt="Web Development Background"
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
          Web Development
        </h1>

        <p className="text-zinc-200 text-lg leading-relaxed mb-6">
          Web development is the backbone of modern digital products. It transforms
          ideas into reliable, scalable, and high-performance web applications Web development refers to the technical process of building,
           creating, and maintaining websites and web applications that run online on a browser. It primarily involves coding, programming (front-end and back-end), database management, and content management systems (CMS) to ensure functionality and performance. 
.
        </p>

        <p className="text-zinc-300 max-w-4xl mx-auto leading-relaxed">
          By combining frontend interfaces with backend systems, web development
          delivers complete digital experiences that grow with users and businesses.
        </p>
      </section>

      {/* WHAT IS WEB DEVELOPMENT */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-sky-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(14,165,233,0.4)]
                        hover:-translate-y-1">
          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-sky-400 transition">
            What is Web Development?
          </h2>

          <p className="text-zinc-300 max-w-5xl mx-auto text-center leading-relaxed">
            Web development focuses on building interactive systems that run on
            browsers and servers. It includes interface design, system logic,
            performance optimization, and data management Web development refers to the technical process of building, 
            creating, and maintaining websites and web applications that run online on a browser. 
            It primarily involves coding, programming (front-end and back-end), database management,
             and content management systems (CMS) to ensure functionality and performance. 

          </p>
        </div>
      </section>

      {/* FRONTEND VS BACKEND */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <h2 className="text-3xl font-medium text-center mb-16">
          Frontend vs Backend
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                          transition-all duration-300
                          hover:border-sky-500/70 hover:bg-zinc-900
                          hover:-translate-y-1">
            <h3 className="text-2xl font-semibold mb-6 text-center
                           group-hover:text-sky-400 transition">
              Frontend Development
            </h3>

            <p className="text-zinc-300 leading-relaxed text-center">
              Frontend development focuses on everything users see and interact
              with. It ensures responsive layouts, smooth animations, and clear
              visual hierarchy across all devices.
            </p>
          </div>

          <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-10
                          transition-all duration-300
                          hover:border-sky-500/70 hover:bg-zinc-900
                          hover:-translate-y-1">
            <h3 className="text-2xl font-semibold mb-6 text-center
                           group-hover:text-sky-400 transition">
              Backend Development
            </h3>

            <p className="text-zinc-300 leading-relaxed text-center">
              Backend development handles data, authentication, APIs, and system
              performance. It ensures security, scalability, and reliability
              behind the scenes.
            </p>
          </div>
        </div>
      </section>

      {/* DEEP DIVE */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-sky-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(14,165,233,0.4)]
                        hover:-translate-y-1">

          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-sky-400 transition">
            Deep Dive into Web Development
          </h2>

          <div className="space-y-6 text-zinc-300 leading-relaxed max-w-5xl mx-auto">
            <p>
              Web development is not just about writing code. It is about designing
              systems that can evolve over time while maintaining performance and
              security.
            </p>

            <p>
              Modern applications rely on modular architecture, reusable components,
              and automation tools to reduce complexity and improve maintainability.
            </p>

            <p>
              These practices allow teams to deliver features faster while ensuring
              long-term stability.
            </p>
          </div>
        </div>
      </section>

      {/* LIFECYCLE */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-sky-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(14,165,233,0.4)]
                        hover:-translate-y-1">

          <h2 className="text-3xl font-medium text-center mb-16
                         group-hover:text-sky-400 transition">
            Web Development Lifecycle
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
            {[
              { title: "Planning", text: "Defining goals and system requirements." },
              { title: "Development", text: "Building frontend and backend features." },
              { title: "Testing", text: "Ensuring quality, performance, and security." },
              { title: "Deployment", text: "Launching and maintaining the system." },
            ].map((item, i) => (
              <div key={i}>
                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-zinc-300 text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-40">
        <div className="group bg-zinc-900/70 border border-zinc-800 rounded-3xl p-12
                        transition-all duration-300
                        hover:border-sky-500/70 hover:bg-zinc-900
                        hover:shadow-[0_0_40px_-10px_rgba(14,165,233,0.4)]
                        hover:-translate-y-1">

          <h2 className="text-3xl font-medium text-center mb-10
                         group-hover:text-sky-400 transition">
            Common Questions
          </h2>

          <div className="space-y-6 text-zinc-300 leading-relaxed max-w-5xl mx-auto text-center">
            <p>
              <span className="font-semibold text-white">Is web development only coding?</span><br />
              No. It includes planning, design, optimization, testing, and maintenance.
            </p>

            <p>
              <span className="font-semibold text-white">Why scalability matters?</span><br />
              Scalability ensures systems can grow without performance issues.
            </p>

            <p>
              <span className="font-semibold text-white">How does it impact business?</span><br />
              Reliable web systems increase trust, engagement, and efficiency.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Web;
