const About = () => {
  return (
    <div className="relative min-h-screen bg-zinc-900 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">

        {/* HERO */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-semibold mb-6">
            About Us
          </h1>
          <p className="text-zinc-400 text-lg">
            We are a digital-focused team passionate about building meaningful
            products and delivering high-quality experiences.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">

          {/* Text */}
          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Who we are
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Our mission is to create digital solutions that combine clean
              design, solid engineering, and thoughtful user experience.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              We believe in simplicity, scalability, and building products
              that are designed to grow with your business.
            </p>
          </div>

          {/* Highlight Box */}
          <div className="bg-zinc-800/70 backdrop-blur border border-zinc-700
                          rounded-2xl p-10
                          transition-all duration-300
                          hover:border-blue-500/50">
            <h3 className="text-2xl font-medium mb-4">
              Our Vision
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              To empower businesses with modern digital tools that help them
              move faster, work smarter, and scale confidently.
            </p>
          </div>

        </div>

        {/* VALUES */}
        <div>
          <h2 className="text-3xl font-semibold text-center mb-12">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="group bg-zinc-800 p-8 rounded-xl
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-blue-600/10 hover:border-blue-500/60">
              <h4 className="text-xl font-medium mb-3
                             transition-colors group-hover:text-blue-400">
                Simplicity
              </h4>
              <p className="text-zinc-400 text-sm
                            transition-colors group-hover:text-zinc-200">
                Clean solutions focused on what really matters.
              </p>
            </div>

            <div className="group bg-zinc-800 p-8 rounded-xl
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-green-600/10 hover:border-green-500/60">
              <h4 className="text-xl font-medium mb-3
                             transition-colors group-hover:text-green-400">
                Quality
              </h4>
              <p className="text-zinc-400 text-sm
                            transition-colors group-hover:text-zinc-200">
                High standards in design, code, and performance.
              </p>
            </div>

            <div className="group bg-zinc-800 p-8 rounded-xl
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-purple-600/10 hover:border-purple-500/60">
              <h4 className="text-xl font-medium mb-3
                             transition-colors group-hover:text-purple-400">
                Growth
              </h4>
              <p className="text-zinc-400 text-sm
                            transition-colors group-hover:text-zinc-200">
                Always learning, improving, and evolving.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
