import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Home = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    // تأخير بسيط قبل بداية الأنيميشن
    setTimeout(() => setShow(true), 150);
  }, []);

  return (
    <div className="relative bg-zinc-900 text-white overflow-hidden pt-24">

      {/* Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />

      {/* HERO */}
      <section
        className={`relative z-10 min-h-[70vh] flex items-center justify-center px-6
        transition-all duration-[1100ms] ease-out
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-3xl text-center">
          <h1 className="text-5xl font-semibold leading-tight mb-6">
            Build digital experiences<br />
            that actually matter.
          </h1>

          <p className="text-zinc-400 text-lg mb-10">
            A modern platform designed to help you grow, scale,
            and deliver better products with confidence.
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate("/services")}
              className="bg-blue-600 px-6 py-3 rounded-lg font-medium
                         transition hover:bg-blue-700"
            >
              Explore Services
            </button>

            <button
              onClick={() => navigate("/about")}
              className="border border-zinc-700 px-6 py-3 rounded-lg
                         text-zinc-300 transition hover:bg-zinc-800"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        className={`relative z-10 max-w-7xl mx-auto px-6 pb-20
        transition-all duration-[1100ms] ease-out delay-300
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Clean Architecture",
              text: "A scalable structure that keeps your codebase organized.",
            },
            {
              title: "Performance First",
              text: "Optimized for speed and smooth user experience.",
            },
            {
              title: "Modern UI/UX",
              text: "Thoughtfully designed interfaces with subtle motion.",
            },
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

      {/* NAV SECTIONS */}
      <section
        className={`relative z-10 bg-zinc-950 py-20
        transition-all duration-[1100ms] ease-out delay-600
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Navigate the platform
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              onClick={() => navigate("/about")}
              className="group cursor-pointer p-8 rounded-xl bg-zinc-900
                         border border-zinc-700
                         transition-all duration-300
                         hover:bg-blue-600/10 hover:border-blue-500/60
                         hover:-translate-y-1"
            >
              <h4 className="text-lg font-medium mb-2
                             transition-colors duration-300
                             group-hover:text-blue-400">
                About
              </h4>
              <p className="text-zinc-400 text-sm
                            transition-colors duration-300
                            group-hover:text-zinc-200">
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
              <h4 className="text-lg font-medium mb-2
                             transition-colors duration-300
                             group-hover:text-green-400">
                Services
              </h4>
              <p className="text-zinc-400 text-sm
                            transition-colors duration-300
                            group-hover:text-zinc-200">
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
              <h4 className="text-lg font-medium mb-2
                             transition-colors duration-300
                             group-hover:text-purple-400">
                Contact
              </h4>
              <p className="text-zinc-400 text-sm
                            transition-colors duration-300
                            group-hover:text-zinc-200">
                Get in touch and start the conversation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT BOTTOM */}
      <section
        className={`relative z-10 py-24 px-6
        transition-all duration-[1100ms] ease-out delay-900
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-semibold mb-4">
            Ready to talk?
          </h2>
          <p className="text-zinc-400 mb-10">
            We’d love to hear from you. Let’s build something great together.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="bg-purple-600 px-8 py-4 rounded-lg font-medium
                       transition hover:bg-purple-700 hover:scale-105"
          >
            Contact Us
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;
