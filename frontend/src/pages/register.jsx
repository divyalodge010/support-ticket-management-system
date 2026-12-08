import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock } from "lucide-react";

const API_BASE = "http://localhost:4000";

function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    role: "user",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.mobile) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.mobile.length !== 10) {
      setError("Mobile number must be exactly 10 digits.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/user/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed. Please try again.");
        setLoading(false);
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      setLoading(false);
      navigate("/login");
    } catch (err) {
      console.error("signup error:", err);
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-100 py-10 px-4">
        <div className="w-full max-w-lg bg-gray-100 rounded-xl shadow-xl p-6 sm:p-8">
          <div className="flex flex-col items-center mb-6">
            <h3 className="text-blue-900 text-2xl font-bold text-center">
              Registration Form
            </h3>
            <p className="text-gray-500 text-sm">
              Create your account to get started
            </p>
          </div>


          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <User size={18} className="text-blue-900" /> Full Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="rounded-md border border-gray-300 w-full px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                type="text"
                required
              />
            </div>

            {/* Mobile */}
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Phone size={18} className="text-blue-900" /> Mobile
              </label>
              <input
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                placeholder="10 digit number"
                className="rounded-md border border-gray-300 w-full px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                type="text"
                required
              />
            </div>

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
                  "Registering..."
                </>
              ) : (
                "Register Now"
              )}
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-bold hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Register;
