export default function Sidebar({ name, onLogout }) {
  return (
    <aside className="bg-gray-900 text-white p-4 flex flex-wrap items-center gap-4 md:flex-col md:items-start md:w-56 md:h-screen md:sticky md:top-0">
      <h2 className="text-lg font-bold">Task Tracker</h2>
      <nav className="flex gap-4 text-sm text-gray-300 md:flex-col">
        <a href="#overview">Overview</a>
        <a href="#task-form">Add task</a>
        <a href="#tasks">My tasks</a>
      </nav>
      <div className="ml-auto flex items-center gap-3 md:ml-0 md:mt-auto md:flex-col md:items-start">
        <span className="text-sm">{name}</span>
        <button onClick={onLogout} className="rounded-lg bg-gray-700 px-3 py-1.5 text-sm">Logout</button>
      </div>
    </aside>
  );
}