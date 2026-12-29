import { NavLink } from "react-router-dom";
import { BarChart3, ListTodo, LogOut, PlusCircle } from "lucide-react";

const links = [
  ["/", "Analytics", BarChart3],
  ["/add", "Add Task", PlusCircle],
  ["/tasks", "My Tasks", ListTodo],
];

export default function Sidebar({ name, onLogout }) {
  return (
    <>
      <aside className="sticky top-0 z-20 flex items-center justify-between bg-gray-900 p-4 text-white md:h-screen md:w-60 md:flex-col md:items-stretch md:justify-start md:gap-8">
        <div className="flex items-center gap-3">
          <img
            src="/logo.svg"
            alt=""
            className="h-9 w-9 rounded-lg ring-1 ring-white/30"
          />
          <span className="text-lg font-bold">Task Tracker</span>
        </div>
        <nav className="hidden md:flex md:flex-col md:gap-1">
          {links.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 transition ${isActive ? "bg-white/15 text-white" : "text-gray-300 hover:bg-white/10"}`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:mt-auto md:flex-col md:items-stretch">
          <div className="flex items-center gap-2 md:gap-3 md:rounded-xl md:border md:border-white/10 md:bg-white/5 md:p-3">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-600 font-bold uppercase ring-2 ring-white/20 md:h-11 md:w-11 md:text-lg"
            >
              {name?.trim().charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="max-w-20 truncate text-sm font-semibold leading-tight sm:max-w-40 md:text-lg">
                {name}
              </p>
              <p className="hidden items-center gap-1.5 text-xs text-gray-300 md:flex">
                <span className="h-2 w-2 rounded-full bg-green-500" /> Signed in
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            aria-label="Logout"
            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-white/10 p-2.5 text-sm transition hover:bg-red-600 md:px-3 md:py-2"
          >
            <LogOut size={16} />{" "}
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-gray-200 bg-white py-2 md:hidden">
        {links.map(([to, label, Icon]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 text-xs ${isActive ? "font-bold text-indigo-600" : "text-gray-500"}`
            }
          >
            <Icon size={22} /> {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
