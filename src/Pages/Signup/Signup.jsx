import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");

    // Demo signup (local only)
    localStorage.setItem(
      "registeredUser",
      JSON.stringify({ email, password })
    );

    navigate("/login/user");
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 flex items-center justify-center px-6 overflow-hidden">

      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 w-full max-w-md">

        {/* Card */}
        <div className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-3xl p-10 shadow-xl">

          <h1 className="text-3xl font-semibold text-white mb-2">
            Create your account
          </h1>
          <p className="text-zinc-400 mb-8">
            Join the platform and start exploring our services
          </p>

          <form onSubmit={handleSignup} className="space-y-5">

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl
                         px-4 py-3 text-white
                         focus:outline-none focus:border-green-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl
                         px-4 py-3 text-white
                         focus:outline-none focus:border-green-500"
            />

            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl
                         px-4 py-3 text-white
                         focus:outline-none focus:border-green-500"
            />

            {error && (
              <div className="text-sm text-red-400 bg-red-500/10
                              border border-red-500/30 rounded-lg px-4 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-green-500 text-black py-3 rounded-xl
                         font-medium transition
                         hover:bg-green-400 hover:-translate-y-0.5
                         hover:shadow-[0_0_26px_-10px_rgba(34,197,94,0.75)]"
            >
              Create Account
            </button>
          </form>

          {/* Login link */}
          <p className="mt-8 text-sm text-zinc-400 text-center">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login/user")}
              className="text-green-400 hover:underline"
            >
              Login
            </button>
          </p>
        </div>

        {/* Footer hint */}
        <p className="mt-10 text-center text-xs text-zinc-500">
          This is a demo signup using local storage only.
        </p>
      </div>
    </div>
  );
};

export default Signup;
