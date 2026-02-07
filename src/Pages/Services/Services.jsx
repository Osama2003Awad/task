import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-zinc-900 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-semibold mb-6">
            Our Services
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            We deliver modern digital solutions designed to help your business
            grow and scale.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Web Development */}
          <div
            onClick={() => navigate("/web")}
            className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden
                       border border-zinc-700
                       transition-all duration-300
                       hover:-translate-y-2 hover:border-green-500/60"
          >
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
                alt="Web Development"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-green-400 transition-colors">
                Web Development
              </h3>
              <p className="text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors">
                Building fast, scalable, and responsive web applications.
              </p>
            </div>
          </div>

          {/* UI / UX */}
          <div
            onClick={() => navigate("/uiux")}
            className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden
                       border border-zinc-700
                       transition-all duration-300
                       hover:-translate-y-2 hover:border-indigo-500/60"
          >
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80"
                alt="UI UX"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-indigo-400 transition-colors">
                UI / UX Design
              </h3>
              <p className="text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors">
                Crafting intuitive interfaces and engaging user experiences.
              </p>
            </div>
          </div>

          {/* AI */}
          <div
            onClick={() => navigate("/ai")}
            className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden
                       border border-zinc-700
                       transition-all duration-300
                       hover:-translate-y-2 hover:border-cyan-500/60"
          >
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
                alt="AI"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-cyan-400 transition-colors">
                Artificial Intelligence
              </h3>
              <p className="text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors">
                Intelligent systems that learn and adapt.
              </p>
            </div>
          </div>

          {/* Data */}
          <div
            onClick={() => navigate("/data")}
            className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden
                       border border-zinc-700
                       transition-all duration-300
                       hover:-translate-y-2 hover:border-blue-500/60"
          >
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
                alt="Data"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-blue-400 transition-colors">
                Data Analysis
              </h3>
              <p className="text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors">
                Turning data into actionable insights.
              </p>
            </div>
          </div>

          {/* Marketing */}
          <div
            onClick={() => navigate("/marketing")}
            className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden
                       border border-zinc-700
                       transition-all duration-300
                       hover:-translate-y-2 hover:border-pink-500/60"
          >
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
                alt="Marketing"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-pink-400 transition-colors">
                Digital Marketing
              </h3>
              <p className="text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors">
                Creative strategies that drive growth.
              </p>
            </div>
          </div>

          {/* Consulting */}
          <div
            onClick={() => navigate("/consulting")}
            className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden
                       border border-zinc-700
                       transition-all duration-300
                       hover:-translate-y-2 hover:border-purple-500/60"
          >
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
                alt="Consulting"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-purple-400 transition-colors">
                Consulting
              </h3>
              <p className="text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors">
                Strategic guidance for smarter decisions.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Services;
