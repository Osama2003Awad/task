import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginAdmin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // demo admin
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ role: "admin", email })
    );

    navigate("/services");
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

        <h1 className="text-3xl font-semibold text-white mb-6">
          Admin Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white"
          />

          <button className="w-full bg-purple-600 text-white py-3 rounded-xl">
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginAdmin;
