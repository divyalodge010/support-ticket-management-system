import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:4000";

function Ticket() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    description: "",
    title: "",
    priority: "Low",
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
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/ticket`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        setError("Failed to create ticket");
        return;
      }

      alert("Ticket Created Successfully");
      navigate("/userDashboard");
    } catch (err) {
      setError(err.message || "Something Went Wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-100 py-10 px-4">
        <div className="w-full max-w-xl bg-gray-100 rounded-xl shadow-xl p-6 sm:p-8">
          <div className="flex flex-col items-center mb-6">
            <h3 className="text-blue-900 text-2xl font-bold text-center">
              Create New Ticket
            </h3>
            <p className="text-gray-500 text-sm">
              Fill in the details below to submit your support request
            </p>
          </div>

          <form className="space-y-4 w-full" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                Title
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Issue Title"
                className="rounded-md border border-gray-300 w-full px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                type="text"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your issue"
                rows="5"
                className="rounded-md border border-gray-300 w-full px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                Priority
              </label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="rounded-md border border-gray-300 bg-white text-gray-800 w-full px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer"
                required
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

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
                  Submitting...
                </>
              ) : (
                "Submit Ticket"
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Ticket;
