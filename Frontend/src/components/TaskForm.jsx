import { useState } from "react";

const empty = { title: "", description: "", priority: "Medium", status: "Pending", dueDate: "" };

export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(
    task ? { ...task, dueDate: task.dueDate?.slice(0, 10) || "" } : empty
  );
  const [saving, setSaving] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const ok = await onSave(form);
    setSaving(false);
    if (ok && !task) setForm(empty);
  };

  const input = "w-full rounded-lg border border-gray-300 p-2";

  return (
    <form id="task-form" onSubmit={submit} className="space-y-3 rounded-xl bg-white p-4 shadow">
      <h3 className="font-semibold">{task ? "Edit task" : "Add task"}</h3>
      <input name="title" placeholder="Title" value={form.title} onChange={change} className={input} required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={change} className={input} />
      <div className="grid gap-3 sm:grid-cols-3">
        <select name="priority" value={form.priority} onChange={change} className={input}>
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <select name="status" value={form.status} onChange={change} className={input}>
          <option>Pending</option><option>In Progress</option><option>Completed</option>
        </select>
        <input type="date" name="dueDate" value={form.dueDate} onChange={change} className={input} />
      </div>
      <div className="flex gap-2">
        <button disabled={saving} className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-50">
          {saving ? "Saving..." : task ? "Update" : "Add"}
        </button>
        {task && <button type="button" onClick={onCancel} className="rounded-lg bg-gray-200 px-4 py-2">Cancel</button>}
      </div>
    </form>
  );
}