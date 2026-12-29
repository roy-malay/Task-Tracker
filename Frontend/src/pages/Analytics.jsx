import { Link } from "react-router-dom";
import { BarChart3, CircleCheck, Clock, ListTodo, Plus } from "lucide-react";
import useStats, { priorityRows, statusRows } from "../useStats";

const card = "rounded-2xl bg-white p-6 shadow";

export default function AnalyticsB() {
  const { stats, error } = useStats();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (error) return <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-600">{error}</p>;
  if (!stats) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((n) => <div key={n} className="h-36 animate-pulse rounded-2xl bg-white" />)}
      </div>
    );
  }

  const share = (value) => (stats.total ? Math.round((value / stats.total) * 100) : 0);
  const percent = share(stats.completed);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const message = !stats.total
    ? "Add your first task to start tracking."
    : percent === 100
      ? "All tasks are done. Great work!"
      : `${stats.total - stats.completed} ${stats.total - stats.completed === 1 ? "task" : "tasks"} left to finish.`;

  const summary = [
    ["Total tasks", stats.total, ListTodo, "bg-indigo-100 text-indigo-600"],
    ["Completed", stats.completed, CircleCheck, "bg-green-100 text-green-600"],
    ["Remaining", stats.total - stats.completed, Clock, "bg-yellow-100 text-yellow-700"],
  ];

  // cumulative slices for the status donut
  let start = 0;
  const slices = statusRows(stats).map(([, value, color]) => {
    const end = start + (stats.total ? (value / stats.total) * 100 : 0);
    const slice = `${color} ${start}% ${end}%`;
    start = end;
    return slice;
  });

  return (
    <>
      <section className="rounded-3xl bg-gray-900 p-6 text-white md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/10 p-3">
              <BarChart3 size={30} aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-bold md:text-3xl">{greeting}, {user.name}</h1>
              <p className="mt-1 text-gray-300">{message}</p>
            </div>
          </div>
          <Link to="/add" className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-gray-900 transition hover:-translate-y-0.5 hover:shadow-lg">
            <Plus size={18} /> Add task
          </Link>
        </div>
        <div className="mt-6 flex justify-between text-sm">
          <span className="text-gray-300">Overall progress</span>
          <b>{percent}%</b>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-green-500 transition-all duration-700" style={{ width: `${percent}%` }} />
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {summary.map(([label, value, Icon, tone]) => (
          <div key={label} className={`${card} flex items-center gap-4`}>
            <div className={`rounded-2xl p-3 ${tone}`}><Icon size={26} /></div>
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-3xl font-bold">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={card}>
          <h2 className="text-lg font-bold">Status</h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-8">
            <div className="grid h-44 w-44 place-items-center rounded-full"
              style={{ background: stats.total ? `conic-gradient(${slices.join(", ")})` : "#e5e7eb" }}>
              <div className="grid h-32 w-32 place-content-center rounded-full bg-white text-center">
                <span className="text-3xl font-bold">{stats.total}</span>
                <span className="text-sm text-gray-500">tasks</span>
              </div>
            </div>
            <ul className="min-w-40 flex-1 space-y-3">
              {statusRows(stats).map(([label, value, color]) => (
                <li key={label} className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3">
                  <span className="h-3 w-3 rounded-full" style={{ background: color }} />
                  <span className="flex-1">{label}</span>
                  <b>{value}</b>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={card}>
          <h2 className="text-lg font-bold">Priority</h2>
          <div className="mt-5 space-y-5">
            {priorityRows(stats).map(([label, value, color]) => (
              <div key={label}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{label}</span>
                  <span className="text-gray-500">{value} ({share(value)}%)</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${share(value)}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}