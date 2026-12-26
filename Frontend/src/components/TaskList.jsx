const colors = { Low: "bg-green-100 text-green-700", Medium: "bg-yellow-100 text-yellow-700", High: "bg-red-100 text-red-700" };

export default function TaskList({ tasks, onEdit, onDelete, onStatus }) {
  if (!tasks.length) return <p className="text-gray-500">No tasks found.</p>;

  return (
    <ul className="space-y-3">
      {tasks.map((t) => (
        <li key={t._id} className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow sm:flex-row sm:items-center">
          <div className="flex-1 min-w-0 break-words">
            <p className="font-semibold">{t.title}</p>
            {t.description && <p className="text-sm text-gray-600">{t.description}</p>}
            <div className="mt-1 flex flex-wrap gap-2 text-xs">
              <span className={`rounded px-2 py-0.5 ${colors[t.priority]}`}>{t.priority}</span>
              {t.dueDate && <span className="text-gray-500">Due {new Date(t.dueDate).toLocaleDateString("en-IN", { timeZone: "UTC" })}</span>}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <select value={t.status} onChange={(e) => onStatus(t._id, e.target.value)} className="rounded-lg border border-gray-300 p-1.5">
              <option>Pending</option><option>In Progress</option><option>Completed</option>
            </select>
            <button onClick={() => onEdit(t)} className="text-indigo-600">Edit</button>
            <button onClick={() => onDelete(t._id)} className="text-red-600">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}