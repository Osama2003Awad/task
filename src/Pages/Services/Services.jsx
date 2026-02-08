import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  /* ================= ADMIN ================= */
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const isAdmin = currentUser?.role === "admin";

  const [adminCards, setAdminCards] = useState([]);
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [imageData, setImageData] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("adminServices")) || [];
    setAdminCards(stored);
  }, []);

  const handlePickImage = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => setImageData(reader.result);
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setProductName("");
    setDescription("");
    setImageData("");
    setEditingId(null);
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!productName || !description || !imageData) return;

    let updated;

    if (editingId) {
      updated = adminCards.map((c) =>
        c.id === editingId
          ? { ...c, productName, description, image: imageData }
          : c
      );
    } else {
      updated = [
        {
          id: Date.now(),
          productName,
          description,
          image: imageData,
        },
        ...adminCards,
      ];
    }

    setAdminCards(updated);
    localStorage.setItem("adminServices", JSON.stringify(updated));
    resetForm();
  };

  const handleEdit = (card) => {
    setEditingId(card.id);
    setProductName(card.productName);
    setDescription(card.description);
    setImageData(card.image);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    const updated = adminCards.filter((c) => c.id !== id);
    setAdminCards(updated);
    localStorage.setItem("adminServices", JSON.stringify(updated));
  };

  return (
    <div className="relative min-h-screen bg-zinc-900 text-white overflow-hidden">

      {/* Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-semibold mb-6">Our Services</h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            We deliver modern digital solutions designed to help your business
            grow and scale.
          </p>
        </div>

        {/* ================= ADMIN FORM ================= */}
        {isAdmin && (
          <form
            onSubmit={handleAddOrEdit}
            className="mb-24 max-w-4xl mx-auto bg-zinc-800 border border-zinc-700 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-medium mb-8">
              {editingId ? "Edit Product Card" : "Add New Product Card"}
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <input
                placeholder="Product name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-4"
              />
              <input
                placeholder="Product description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-4"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePickImage}
                  className="hidden"
                />
                <div className="h-36 rounded-xl border border-dashed border-zinc-600 bg-zinc-900
                                flex flex-col items-center justify-center
                                hover:border-green-500 transition">
                  <span className="text-sm text-zinc-300">
                    Click to upload image
                  </span>
                  <span className="text-xs text-zinc-500 mt-1">
                    Image is required
                  </span>
                </div>
              </label>

              <div className="h-36 rounded-xl border border-zinc-700 bg-zinc-900 overflow-hidden">
                {imageData ? (
                  <img
                    src={imageData}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="h-full flex items-center justify-center text-zinc-500">
                    Image preview
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                disabled={!productName || !description || !imageData}
                className={`px-8 py-4 rounded-xl font-medium transition
                  ${
                    productName && description && imageData
                      ? "bg-green-500 text-black hover:bg-green-400"
                      : "bg-zinc-600 text-zinc-400 cursor-not-allowed"
                  }`}
              >
                {editingId ? "Save Changes" : "Add Card"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-8 py-4 rounded-xl border border-zinc-600"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}

        {/* ================= ORIGINAL CARDS (مفيش ولا حرف اتغير) ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Web Development */}
          <div onClick={() => navigate("/web")} className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 transition-all duration-300 hover:-translate-y-2 hover:border-green-500/60">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-green-400">Web Development</h3>
              <p className="text-zinc-400 text-sm">Building fast, scalable, and responsive web applications.</p>
            </div>
          </div>

          {/* UI / UX */}
          <div onClick={() => navigate("/uiux")} className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500/60">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-indigo-400">UI / UX Design</h3>
              <p className="text-zinc-400 text-sm">Crafting intuitive interfaces and engaging user experiences.</p>
            </div>
          </div>

          {/* AI */}
          <div onClick={() => navigate("/ai")} className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/60">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-cyan-400">Artificial Intelligence</h3>
              <p className="text-zinc-400 text-sm">Intelligent systems that learn and adapt.</p>
            </div>
          </div>

          {/* Data */}
          <div onClick={() => navigate("/data")} className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/60">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-blue-400">Data Analysis</h3>
              <p className="text-zinc-400 text-sm">Turning data into actionable insights.</p>
            </div>
          </div>

          {/* Marketing */}
          <div onClick={() => navigate("/marketing")} className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 transition-all duration-300 hover:-translate-y-2 hover:border-pink-500/60">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-pink-400">Digital Marketing</h3>
              <p className="text-zinc-400 text-sm">Creative strategies that drive growth.</p>
            </div>
          </div>

          {/* Consulting */}
          <div onClick={() => navigate("/consulting")} className="group cursor-pointer bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/60">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium mb-3 group-hover:text-purple-400">Consulting</h3>
              <p className="text-zinc-400 text-sm">Strategic guidance for smarter decisions.</p>
            </div>
          </div>

        </div>

        {/* ================= ADMIN CARDS SECTION (الشكل الجديد فقط) ================= */}
        {adminCards.length > 0 && (
          <section className="relative py-28 mt-24">

            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <span className="inline-block mb-4 px-4 py-1 text-xs font-medium text-green-400 border border-green-500/30 rounded-full">
                  New
                </span>
                <h2 className="text-4xl font-semibold mb-4">
                  Our Latest Products
                </h2>
                <p className="text-zinc-400 max-w-2xl mx-auto">
                  Products added by admin and visible to all users.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {adminCards.map((card) => (
                  <div
                    key={card.id}
                    className="group bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 transition-all duration-300 hover:-translate-y-2 hover:border-green-500/60"
                  >
                    <div className="h-48 overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.productName}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-medium mb-3 group-hover:text-green-400">
                        {card.productName}
                      </h3>
                      <p className="text-zinc-400 text-sm">
                        {card.description}
                      </p>

                      {isAdmin && (
                        <div className="flex gap-4 mt-4 text-sm">
                          <button
                            onClick={() => handleEdit(card)}
                            className="text-green-400"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(card.id)}
                            className="text-red-400"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default Services;
