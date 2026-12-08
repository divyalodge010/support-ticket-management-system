import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

const API_BASE = "http://localhost:4000";

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "user",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || " Please try again.");
        setLoading(false);
        return;
      }

      //  Save JWT token received on signup

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.role) localStorage.setItem("role", data.role);
      if (data.userId) localStorage.setItem("userId", data.userId);

      setLoading(false);

      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/userDashboard");
      }
    } catch (err) {
      console.error("login error:", err);
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 py-10 px-4">
      <div className="w-full max-w-lg bg-gray-100 rounded-xl shadow-xl p-6 sm:p-8">
        <div className="flex flex-col items-center mb-6">
          <h3 className="text-blue-900 text-2xl font-bold text-center">
            User Login
          </h3>
          <p className="text-gray-500 text-sm">
            Sign in to your account to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Mail size={18} className="text-blue-900" /> Email
            </label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              className="rounded-md border border-gray-300 w-full px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              type="email"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1 relative">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Lock size={18} className="text-blue-900" /> Password
            </label>
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="rounded-md border border-gray-300 w-full px-3 py-2 pr-10 focus:ring-2 focus:ring-blue-400 outline-none"
              type="password"
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="bg-red-50 text-red-600 text-xs p-2.5 rounded border border-red-200 text-center font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-bold py-3 mt-2 rounded-md transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                "Logging in..."
              </>
            ) : (
              "Login Now"
            )}
          </button>

          <div className="text-center pt-2">
            <p className="text-sm text-gray-600">
              Don't have an account?
              <Link
                to="/Register"
                className="ml-1 text-blue-600 font-bold hover:underline"
              >
                Register Here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
