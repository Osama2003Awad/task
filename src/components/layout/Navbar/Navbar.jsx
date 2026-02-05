import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50
                    bg-zinc-900/90 backdrop-blur
                    border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4
                      flex items-center justify-between">

        {/* LEFT */}
        <div
          onClick={() => navigate("/")}
          className="text-white font-semibold text-lg
                     cursor-pointer hover:text-blue-400 transition"
        >
          zedny
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate("/")}
            className={`text-sm transition
              ${location.pathname === "/"
                ? "text-white"
                : "text-zinc-400 hover:text-white"}`}
          >
            Home
          </button>

          <button
            onClick={handleLogout}
            className="text-sm text-red-400 hover:text-red-500 transition"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
