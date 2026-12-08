import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:4000";

function UserDashboard() {
  const [tickets, setTickets] = useState([]);
  const [editTitle, setEditTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editPriority, setEditPriority] = useState("Medium");
  const [editDescription, setEditDescription] = useState("");

  const navigate = useNavigate();

  const fetchTickets = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE}/api/ticket/my-ticket`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      setTickets(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log("failed to fetch", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const editData = (ticket) => {
    setEditId(ticket._id);
    setEditTitle(ticket.title);
    setEditPriority(ticket.priority);
    setEditDescription(ticket.description || "");
  };

  const handleEdit = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE}/api/ticket/my-ticket/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: editTitle,
          priority: editPriority,
          description: editDescription,
        }),
      });

      if (response.ok) {
        setEditId(null);
        fetchTickets();
      }
    } catch (err) {
      console.log("failed to edit", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE}/api/ticket/my-ticket/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setTickets((prev) => prev.filter((t) => t._id !== id));
      }
    } catch (err) {
      console.log("failed to delete", err);
    }
  };

  const statuscolor = {
    Open: "bg-sky-50 text-sky-700 border-sky-200",
    "In Progress": "bg-amber-50 text-amber-700 border-amber-200",
    Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">User Dashboard</h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold">My Tickets</h2>

          <button
            onClick={() => navigate("/ticket")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Create Ticket
          </button>
        </div>

        {tickets.length === 0 ? (
          <p>No tickets found. Create your first ticket!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-3">Title</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {tickets.map((ticket) => (
                  <tr key={ticket._id} className="hover:bg-slate-50">
                    <td className="p-4 pl-6 text-slate-900 font-semibold">
                      {editId === ticket._id ? (
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="border border-slate-300 rounded-lg px-2.5 py-1 text-xs w-full"
                        />
                      ) : (
                        ticket.title
                      )}
                    </td>


                    <td className="p-4">
                      {editId === ticket._id ? (
                        <select
                          value={editPriority}
                          onChange={(e) => setEditPriority(e.target.value)}
                          className="border border-slate-300 rounded-lg px-2 py-1 text-xs"
                        >
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                      ) : (
                        ticket.priority
                      )}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${
                          statuscolor[ticket.status] || statuscolor.Open
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </td>

                    <td className="p-4 pr-6 text-right whitespace-nowrap">
                      {ticket.status === "Open" ? (
                        editId === ticket._id ? (
                          <div className="inline-flex gap-2">
                            <button
                              onClick={() => handleEdit(ticket._id)}
                              className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditId(null)}
                              className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex gap-2">
                            <button
                              onClick={() => editData(ticket)}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(ticket._id)}
                              className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Delete
                            </button>

                            
                          </div>
                        )
                      ) : (
                        <span className="text-slate-400 text-[11px]">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;