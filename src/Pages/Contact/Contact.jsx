import { useState } from "react";
import contactStrings from "../../localization/contactStrings";

const Contact = () => {
  const [lang, setLang] = useState(
    () => localStorage.getItem("contactLang") || "en"
  );

  // ✅ أهم سطر: اللغة بتتحدد فورًا في نفس الرندر
  contactStrings.setLanguage(lang);

  const changeLang = (newLang) => {
    localStorage.setItem("contactLang", newLang);
    setLang(newLang);
  };

  return (
    <div className="relative min-h-screen bg-zinc-900 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">

        {/* Header */}
        <div className="text-center mb-20">

          {/* Language Switch (fixed) */}
          <div className="flex justify-end gap-3 mb-6">
            <button
              type="button"
              onClick={() => changeLang("en")}
              className={`text-sm transition ${
                lang === "en" ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              English
            </button>

            <button
              type="button"
              onClick={() => changeLang("ar")}
              className={`text-sm transition ${
                lang === "ar" ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              العربيه
            </button>
          </div>

          <h1 className="text-5xl font-semibold mb-6">
            {contactStrings.headerTitle}
          </h1>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto whitespace-pre-line">
            {contactStrings.headerDesc}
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
                {contactStrings.emailTitle}
              </h3>
              <p className="text-zinc-400 group-hover:text-zinc-200 transition">
                zedny@company.com
              </p>
            </div>

            <div className="group p-6 rounded-xl bg-zinc-800
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-blue-600/10 hover:border-blue-500/60">
              <h3 className="text-xl font-medium mb-2
                             transition-colors group-hover:text-blue-400">
                {contactStrings.phoneTitle}
              </h3>
              <p className="text-zinc-400 group-hover:text-zinc-200 transition">
                +2 (021) 213 4515
              </p>
            </div>

            <div className="group p-6 rounded-xl bg-zinc-800
                            border border-zinc-700
                            transition-all duration-300
                            hover:bg-green-600/10 hover:border-green-500/60">
              <h3 className="text-xl font-medium mb-2
                             transition-colors group-hover:text-green-400">
                {contactStrings.locationTitle}
              </h3>
              <p className="text-zinc-400 group-hover:text-zinc-200 transition">
                Hybrid • Mokattam
              </p>
            </div>

          </div>

          {/* Form */}
          <div className="bg-zinc-800/70 backdrop-blur
                          border border-zinc-700 rounded-2xl p-8">

            <h2 className="text-2xl font-medium mb-6">
              {contactStrings.formTitle}
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder={contactStrings.namePh}
                className="w-full bg-zinc-900 border border-zinc-700
                           rounded-lg px-4 py-3 text-sm
                           outline-none focus:border-blue-500 transition"
              />

              <input
                type="email"
                placeholder={contactStrings.emailPh}
                className="w-full bg-zinc-900 border border-zinc-700
                           rounded-lg px-4 py-3 text-sm
                           outline-none focus:border-blue-500 transition"
              />

              <textarea
                rows="5"
                placeholder={contactStrings.messagePh}
                className="w-full bg-zinc-900 border border-zinc-700
                           rounded-lg px-4 py-3 text-sm resize-none
                           outline-none focus:border-blue-500 transition"
              />

              <button
                type="submit"
                className="w-full bg-purple-600 py-3 rounded-lg font-medium
                           transition hover:bg-purple-700 hover:scale-[1.02]"
              >
                {contactStrings.sendBtn}
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
