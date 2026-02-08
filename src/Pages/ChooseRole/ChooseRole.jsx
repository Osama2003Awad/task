import { useNavigate } from "react-router-dom";

const ChooseRole = () => {
  const navigate = useNavigate();

  const choose = (role) => {
    localStorage.setItem(
      "loginRole",
      role
    );

    navigate(role === "admin" ? "/login/admin" : "/login/user");
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center space-y-8">

        <h1 className="text-3xl font-semibold text-white">
          Choose Login Type
        </h1>
        <p className="text-zinc-400">
          Select how you want to access the platform
        </p>

        <div className="space-y-4">
          <button
            onClick={() => choose("user")}
            className="w-full py-4 rounded-xl
                       bg-green-500 text-black font-medium
                       hover:bg-green-400 transition"
          >
            Login as User
          </button>

          <button
            onClick={() => choose("admin")}
            className="w-full py-4 rounded-xl
                       border border-zinc-700 text-white
                       hover:bg-zinc-800 transition"
          >
            Login as Admin
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChooseRole;
