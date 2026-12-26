import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import Sidebar from "../components/Sidebar.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const latest = useRef(0);

  const showError = (err) => setError(err.response?.data?.message || "Cannot reach the server");

  const load = useCallback(async () => {
    const id = ++latest.current;
    try {
      const [list, counts] = await Promise.all([
        api.get("/tasks", { params: filters }),
        api.get("/dashboard/stats"),
      ]);
      if (id !== latest.current) return; // ignore older, slower replies
      setTasks(list.data);
      setStats(counts.data);
      setError("");
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // wait 300ms after typing before searching
  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

  // run a change, then reload the list and stats
  const run = async (action) => {
    try {
      await action();
      await load();
      return true;
    } catch (err) {
      showError(err);
      return false;
    }
  };

  const save = async (form) => {
    const ok = await run(() =>
      editing ? api.put(`/tasks/${editing._id}`, form) : api.post("/tasks", form)
    );
    if (ok) setEditing(null);
    return ok;
  };

  const remove = (id) => {
    if (window.confirm("Delete this task?")) {
      run(() => api.delete(`/tasks/${id}`));
      if (editing?._id === id) setEditing(null);
    }
  };

  const edit = (task) => {
    setEditing(task);
    document.getElementById("task-form").scrollIntoView({ behavior: "smooth" });
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });
  const input = "rounded-lg border border-gray-300 bg-white p-2";
  const cards = [
    ["Total Tasks", stats.total], ["Pending", stats.pending],
    ["In Progress", stats.inProgress], ["Completed", stats.completed],
  ];

  return (
    <div className="min-h-screen bg-gray-100 md:flex">
      <Sidebar name={user.name} onLogout={logout} />
      <main className="flex-1 space-y-6 p-4 md:p-8">
        <section id="overview" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cards.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-white p-4 shadow">
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-3xl font-bold">{value}</p>
            </div>
          ))}
        </section>

        {error && <p className="rounded bg-red-50 p-3 text-red-600">{error}</p>}

        <TaskForm key={editing?._id || "new"} task={editing} onSave={save} onCancel={() => setEditing(null)} />

        <section id="tasks" className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <input name="search" placeholder="Search by title" value={filters.search} onChange={change} className={input} />
            <select name="status" value={filters.status} onChange={change} className={input}>
              <option value="">All statuses</option><option>Pending</option><option>In Progress</option><option>Completed</option>
            </select>
            <select name="priority" value={filters.priority} onChange={change} className={input}>
              <option value="">All priorities</option><option>Low</option><option>Medium</option><option>High</option>
            </select>
          </div>
          {loading ? (
            <p className="text-gray-500">Loading tasks...</p>
          ) : (
            <TaskList tasks={tasks} onEdit={edit} onDelete={remove} onStatus={(id, status) => run(() => api.put(`/tasks/${id}`, { status }))} />
          )}
        </section>
      </main>
    </div>
  );
}