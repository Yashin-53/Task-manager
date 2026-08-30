import { NavLink } from "react-router-dom";

function getLinkClasses({ isActive }) {
  return [
    "rounded-lg px-4 py-2 text-sm font-semibold transition",
    isActive
      ? "bg-indigo-600 text-white"
      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
  ].join(" ");
}

export default function AdminNavigation() {
  return (
    <nav
      className="flex flex-wrap gap-2"
      aria-label="Admin navigation"
    >
      <NavLink
        to="/admin"
        end
        className={getLinkClasses}
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/admin/users"
        className={getLinkClasses}
      >
        Users
      </NavLink>

      <NavLink
        to="/admin/tasks"
        className={getLinkClasses}
      >
        All Tasks
      </NavLink>
    </nav>
  );
}