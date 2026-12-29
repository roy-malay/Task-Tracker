import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";

export default function Layout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 md:flex">
      <Sidebar name={user.name} onLogout={logout} />
      <main className="min-w-0 flex-1 space-y-6 p-4 pb-24 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}