const Services = () => {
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

          {/* Service 1 */}
          <div className="group bg-zinc-800 rounded-2xl overflow-hidden
                          border border-zinc-700
                          transition-all duration-300
                          hover:-translate-y-2 hover:border-green-500/60">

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
              <h3 className="text-xl font-medium mb-3
                             transition-colors group-hover:text-green-400">
                Web Development
              </h3>
              <p className="text-zinc-400 text-sm
                            transition-colors group-hover:text-zinc-200">
                Building fast, scalable, and responsive web applications.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="group bg-zinc-800 rounded-2xl overflow-hidden
                          border border-zinc-700
                          transition-all duration-300
                          hover:-translate-y-2 hover:border-blue-500/60">

            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=80"
                alt="UI UX Design"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3
                             transition-colors group-hover:text-blue-400">
                UI / UX Design
              </h3>
              <p className="text-zinc-400 text-sm
                            transition-colors group-hover:text-zinc-200">
                Designing intuitive interfaces and seamless user experiences.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="group bg-zinc-800 rounded-2xl overflow-hidden
                          border border-zinc-700
                          transition-all duration-300
                          hover:-translate-y-2 hover:border-purple-500/60">

            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
                alt="Consulting"
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-medium mb-3
                             transition-colors group-hover:text-purple-400">
                Consulting
              </h3>
              <p className="text-zinc-400 text-sm
                            transition-colors group-hover:text-zinc-200">
                Strategic consulting to help you make smarter decisions.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Services;
