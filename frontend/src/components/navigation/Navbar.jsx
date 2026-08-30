import {
  NavLink,
  useNavigate
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext.jsx";

function getLinkClasses({ isActive }) {
  return [
    "rounded-lg px-3 py-2 text-sm font-medium transition",
    isActive
      ? "bg-indigo-50 text-indigo-700"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  ].join(" ");
}

export default function Navbar() {
  const navigate = useNavigate();

  const {
    user,
    isAuthenticated,
    isAdmin,
    logout
  } = useAuth();

  function handleLogout() {
    logout();

    navigate("/login", {
      replace: true
    });
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <NavLink
          to="/"
          className="flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
            T
          </span>

          <div>
            <p className="font-bold text-slate-900">
              Task Manager
            </p>

            <p className="text-xs text-slate-500">
              Organize your work
            </p>
          </div>
        </NavLink>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <nav
            className="flex flex-wrap items-center gap-1"
            aria-label="Main navigation"
          >
            <NavLink
              to="/"
              end
              className={getLinkClasses}
            >
              Home
            </NavLink>

            {!isAuthenticated && (
              <>
                <NavLink
                  to="/login"
                  className={getLinkClasses}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className={getLinkClasses}
                >
                  Register
                </NavLink>
              </>
            )}

            {isAuthenticated && (
              <>
                <NavLink
                  to="/tasks"
                  className={getLinkClasses}
                >
                  Tasks
                </NavLink>

                <NavLink
                  to="/profile"
                  className={getLinkClasses}
                >
                  Profile
                </NavLink>

                {isAdmin && (
                  <NavLink
                    to="/admin"
                    className={getLinkClasses}
                  >
                    Admin
                  </NavLink>
                )}
              </>
            )}
          </nav>

          {isAuthenticated && (
            <div className="flex items-center gap-3 border-t border-slate-200 pt-3 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
              <div className="min-w-0 max-w-48">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {user?.name}
                </p>

                <p className="text-xs text-slate-500">
                  {user?.role}
                </p>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}