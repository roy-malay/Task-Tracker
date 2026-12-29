import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, CircleAlert, CircleCheck, Loader2, Pencil, PlusCircle } from "lucide-react";
import { priorityLabels, statusLabels } from "../labels.jsx";

const empty = { title: "", description: "", priority: "Medium", status: "Pending", dueDate: "" };

const priorityColors = {
  Low: "border-green-500 bg-green-100 text-green-700",
  Medium: "border-yellow-500 bg-yellow-100 text-yellow-700",
  High: "border-red-500 bg-red-100 text-red-700",
};

// a row of buttons where one is selected
function Choices({ title, options, value, onPick, colors }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{title}</legend>
      <div className="grid grid-cols-3 gap-2">
        {Object.entries(options).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={value === key}
            onClick={() => onPick(key)}
            className={`cursor-pointer rounded-xl border-2 px-2 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow ${
              value === key
                ? colors?.[key] || "border-gray-900 bg-gray-900 text-white"
                : "border-gray-200 text-gray-500 hover:border-gray-500"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(
    task ? { ...task, dueDate: task.dueDate?.slice(0, 10) || "" } : empty
  );
  const [saving, setSaving] = useState(false);
  const [popup, setPopup] = useState("");
  const [titleError, setTitleError] = useState("");

  useEffect(() => {
    if (!popup) return;
    const timer = setTimeout(() => setPopup(""), 5000);
    return () => clearTimeout(timer);
  }, [popup]);

  const set = (name, value) => setForm({ ...form, [name]: value });
  const change = (e) => set(e.target.name, e.target.value);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setTitleError("Please enter a task title.");
      e.target.elements.title.focus();
      return;
    }
    setSaving(true);
    const ok = await onSave(form);
    setSaving(false);
    if (ok && !task) {
      setForm(empty);
      setPopup("Task added");
    }
  };

  const input = "mt-2 w-full rounded-xl border border-gray-300 bg-white p-3 font-normal outline-none transition hover:border-gray-500 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10";
  const Icon = task ? Pencil : PlusCircle;

  return (
    <form id="task-form" noValidate onSubmit={submit} className="overflow-hidden rounded-3xl bg-white shadow-lg">
      <div className="flex items-center gap-4 bg-gray-900 p-5 text-white">
        <div className="rounded-2xl bg-white/10 p-3">
          <Icon size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold">{task ? "Edit task" : "Create a new task"}</h2>
          <p className="text-sm text-gray-300">{task ? "Update the details below." : "What do you need to get done?"}</p>
        </div>
      </div>

      <div className="space-y-5 p-5 md:p-7">
        <label className="block text-sm font-semibold">
          Title
          <input name="title" placeholder="e.g. Prepare project report" maxLength={100} value={form.title}
            onChange={(e) => { change(e); setTitleError(""); }} aria-invalid={!!titleError} required
            className={titleError ? input.replaceAll("border-gray-300", "border-red-500").replaceAll("border-gray-500", "border-red-500").replaceAll("indigo-600", "red-500") : input} />
          <span className="mt-2 flex items-start justify-between gap-3 text-xs font-normal">
            <span role="alert">
              {titleError && (
                <span className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-1.5 font-medium text-red-600">
                  <CircleAlert size={14} /> {titleError}
                </span>
              )}
            </span>
            <span className="text-gray-500">{form.title.length}/100</span>
          </span>
        </label>

        <label className="block text-sm font-semibold">
          Description
          <textarea name="description" rows={3} placeholder="Add some details (optional)" value={form.description} onChange={change} className={input} />
        </label>

        <Choices title="Priority" options={priorityLabels} value={form.priority} onPick={(v) => set("priority", v)} colors={priorityColors} />
        <Choices title="Status" options={statusLabels} value={form.status} onPick={(v) => set("status", v)} />

        <label className="block text-sm font-semibold">
          <span className="flex items-center gap-2"><CalendarDays size={16} /> Due date</span>
          <input type="date" name="dueDate" value={form.dueDate} onChange={change} className={`${input} cursor-pointer`} />
        </label>

        <div className="flex gap-3">
          <button disabled={saving} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-gray-700 hover:shadow-lg disabled:cursor-wait disabled:opacity-60">
            {saving && <Loader2 size={18} className="animate-spin" />}
            {saving ? "Saving..." : task ? "Update task" : "Add task"}
          </button>
          {task && (
            <button type="button" onClick={onCancel} className="cursor-pointer rounded-xl bg-gray-200 px-6 transition hover:bg-gray-300">Cancel</button>
          )}
        </div>
      </div>

      {popup && (
        <div role="status" className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 font-semibold text-white shadow-xl">
          <CircleCheck size={20} className="text-green-400" /> {popup}
          <Link to="/tasks" className="ml-2 underline underline-offset-4">View my tasks</Link>
        </div>
      )}
    </form>
  );
}