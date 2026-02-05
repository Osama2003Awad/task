const Contact = () => {
  return (
    <div className="relative min-h-screen bg-zinc-900 text-white overflow-hidden">

      {/* Soft background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-semibold mb-6">
            Let’s talk
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Have a question, a project idea, or just want to say hello?
            We’d love to hear from you.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Info */}
          <div className="space-y-8">

            <div className="group p-6 rounded-xl bg-zinc-800
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-purple-600/10 hover:border-purple-500/60">
              <h3 className="text-xl font-medium mb-2
                             transition-colors group-hover:text-purple-400">
                Email
              </h3>
              <p className="text-zinc-400 transition-colors group-hover:text-zinc-200">
                zedny@company.com
              </p>
            </div>

            <div className="group p-6 rounded-xl bg-zinc-800
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-blue-600/10 hover:border-blue-500/60">
              <h3 className="text-xl font-medium mb-2
                             transition-colors group-hover:text-blue-400">
                Phone
              </h3>
              <p className="text-zinc-400 transition-colors group-hover:text-zinc-200">
                +1 (234) 567-890
              </p>
            </div>

            <div className="group p-6 rounded-xl bg-zinc-800
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-green-600/10 hover:border-green-500/60">
              <h3 className="text-xl font-medium mb-2
                             transition-colors group-hover:text-green-400">
                Location
              </h3>
              <p className="text-zinc-400 transition-colors group-hover:text-zinc-200">
                Hybird • Moqattem
              </p>
            </div>

          </div>

          {/* Form */}
          <div className="bg-zinc-800/70 backdrop-blur
                          border border-zinc-700 rounded-2xl p-8">

            <h2 className="text-2xl font-medium mb-6">
              Send us a message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-zinc-900 border border-zinc-700
                           rounded-lg px-4 py-3 text-sm
                           outline-none focus:border-blue-500 transition"
              />

              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-zinc-900 border border-zinc-700
                           rounded-lg px-4 py-3 text-sm
                           outline-none focus:border-blue-500 transition"
              />

              <textarea
                rows="5"
                placeholder="Your message"
                className="w-full bg-zinc-900 border border-zinc-700
                           rounded-lg px-4 py-3 text-sm resize-none
                           outline-none focus:border-blue-500 transition"
              />

              <button
                type="submit"
                className="w-full bg-purple-600 py-3 rounded-lg font-medium
                           transition hover:bg-purple-700 hover:scale-[1.02]"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
