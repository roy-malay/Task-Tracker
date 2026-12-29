import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, CircleCheck, ClipboardList, ListChecks, Pencil, Plus, Search, Trash2 } from "lucide-react";
import api from "../api";
import TaskForm from "../components/TaskForm.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import { priorityLabels, statusLabels, toOptions } from "../labels.jsx";

const badges = { Low: "bg-green-100 text-green-700", Medium: "bg-yellow-100 text-yellow-700", High: "bg-red-100 text-red-700" };
const borders = { Low: "border-t-green-500", Medium: "border-t-yellow-500", High: "border-t-red-500" };

function Chips({ options, value, onPick }) {
  return (
    <div className="flex flex-wrap gap-2">
      {[["", "All"], ...Object.entries(options)].map(([key, label]) => (
        <button key={key} onClick={() => onPick(key)} aria-pressed={value === key}
          className={`cursor-pointer rounded-full px-4 py-2 text-sm transition hover:-translate-y-0.5 ${
            value === key ? "bg-gray-900 text-white shadow" : "bg-white text-gray-600 hover:shadow"
          }`}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(null); // task waiting to be deleted
  const [popup, setPopup] = useState("");

  useEffect(() => {
    if (!popup) return;
    const timer = setTimeout(() => setPopup(""), 2500);
    return () => clearTimeout(timer);
  }, [popup]);

  const showError = (err) => setError(err.response?.data?.message || "Cannot reach the server");

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/tasks", { params: filters });
      setTasks(data);
      setError("");
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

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
    const ok = await run(() => api.put(`/tasks/${editing._id}`, form));
    if (ok) {
      setEditing(null);
      setPopup("Task updated");
    }
    return ok;
  };

  const changeStatus = async (id, status) => {
    const ok = await run(() => api.put(`/tasks/${id}`, { status }));
    if (ok) setPopup("Task updated");
  };

  const confirmDelete = async () => {
    await run(() => api.delete(`/tasks/${deleting._id}`));
    if (editing?._id === deleting._id) setEditing(null);
    setDeleting(null);
  };

  const edit = (task) => {
    setEditing(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filter = (name, value) => setFilters({ ...filters, [name]: value });
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gray-900 p-6 text-white">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold md:text-3xl">
            <div className="rounded-2xl bg-white/10 p-3">
              <ListChecks size={30} aria-hidden="true" /> 
            </div>
            My Tasks
          </h1>
        </div>
        <Link to="/add" className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-gray-900 transition hover:-translate-y-0.5 hover:shadow-lg">
          <Plus size={18} /> Add task
        </Link>
      </header>

      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-600">{error}</p>}
      {editing && <TaskForm key={editing._id} task={editing} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="space-y-3">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input placeholder="Search by title" value={filters.search} onChange={(e) => filter("search", e.target.value)}
            className="w-full rounded-2xl border border-gray-300 bg-white py-3 pl-11 pr-4 outline-none transition hover:border-gray-500 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-500">Status:</span>
          <Chips options={statusLabels} value={filters.status} onPick={(v) => filter("status", v)} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-500">Priority:</span>
          <Chips options={priorityLabels} value={filters.priority} onPick={(v) => filter("priority", v)} />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((n) => <div key={n} className="h-44 animate-pulse rounded-2xl bg-white" />)}
        </div>
      ) : tasks.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-12 text-center text-gray-500">
          <ClipboardList size={48} />
          <p>No tasks found.</p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tasks.map((t) => {
            const done = t.status === "Completed";
            const overdue = !done && t.dueDate && t.dueDate.slice(0, 10) < today;
            return (
              <li key={t._id} className={`flex flex-col gap-3 rounded-2xl border-t-4 bg-white p-5 shadow transition hover:-translate-y-1 hover:shadow-xl ${borders[t.priority]}`}>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={`rounded-full px-3 py-1 font-medium ${badges[t.priority]}`}>{priorityLabels[t.priority]}</span>
                  {overdue && <span className="rounded-full bg-red-600 px-3 py-1 text-white">Overdue</span>}
                </div>

                <div className="min-w-0 flex-1 break-words">
                  <h3 className={`text-lg font-bold ${done ? "text-gray-500 line-through" : ""}`}>{t.title}</h3>
                  {t.description && <p className="mt-1 line-clamp-3 text-sm text-gray-500">{t.description}</p>}
                </div>

                {t.dueDate && (
                  <p className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={16} /> {new Date(t.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                  </p>
                )}

                <div className="flex items-center gap-2 border-t border-gray-200 pt-3">
                  <select aria-label="Status" value={t.status} onChange={(e) => changeStatus(t._id, e.target.value)}
                    className="min-w-0 flex-1 cursor-pointer rounded-lg border border-gray-300 p-2 text-sm">
                    {toOptions(statusLabels)}
                  </select>
                  <button onClick={() => edit(t)} aria-label="Edit task" title="Edit" className="cursor-pointer rounded-lg p-2.5 text-gray-600 transition hover:bg-gray-900 hover:text-white">
                    <Pencil size={18} />
                  </button>
                  <button onClick={() => setDeleting(t)} aria-label="Delete task" title="Delete" className="cursor-pointer rounded-lg p-2.5 text-red-600 transition hover:bg-red-600 hover:text-white">
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {popup && (
        <div role="status" className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 font-semibold text-white shadow-xl">
          <CircleCheck size={20} className="text-green-400" /> {popup}
        </div>
      )}

      {deleting && (
        <ConfirmDialog title={deleting.title} onConfirm={confirmDelete} onCancel={() => setDeleting(null)} />
      )}
    </>
  );
}