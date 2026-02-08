import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginUser = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "currentUser",
      JSON.stringify({ role: "user", email })
    );

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

        <h1 className="text-3xl font-semibold text-white mb-2">
          User Login
        </h1>
        <p className="text-zinc-400 mb-8">
          Login to continue
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-500 text-black py-3 rounded-xl font-medium hover:bg-green-400 transition"
          >
            Login
          </button>
        </form>

        {/* Sign up */}
        <p className="mt-6 text-sm text-zinc-400 text-center">
          Don’t have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="text-green-400 hover:underline"
          >
            Create one
          </button>
        </p>

      </div>
    </div>
  );
};

export default LoginUser;
