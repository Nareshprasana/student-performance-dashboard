import {
  LayoutDashboard,
  FileText,
  BarChart3,
  Highlighter,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col">

      <div className="p-6 border-b border-slate-700">

        <h1 className="text-2xl font-bold">
          📚 Student Dashboard
        </h1>

      </div>

      <nav className="flex-1 p-4 space-y-2">

        <NavLink
          to={`/${user.role}/dashboard`}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to={`/${user.role}/articles`}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
        >
          <FileText size={20} />
          Articles
        </NavLink>

        <NavLink
          to={`/${user.role}/analytics`}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
        >
          <BarChart3 size={20} />
          Analytics
        </NavLink>

        {user.role === "student" && (
          <NavLink
            to="/student/highlights"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
          >
            <Highlighter size={20} />
            Highlights
          </NavLink>
        )}
      </nav>

      <button
        onClick={logout}
        className="m-4 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 rounded-lg p-3"
      >
        <LogOut size={18} />
        Logout
      </button>

    </aside>
  );
}