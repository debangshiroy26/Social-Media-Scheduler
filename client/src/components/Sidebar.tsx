import {
  CalendarDaysIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  UserIcon,
  Wand2Icon,
} from "lucide-react";

import { Link, NavLink, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const Sidebar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}) => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboardIcon, path: "/dashboard" },
    { name: "Accounts", icon: UserIcon, path: "/accounts" },
    { name: "Scheduler", icon: CalendarDaysIcon, path: "/schedule" },
    { name: "AI Composer", icon: Wand2Icon, path: "/ai-composer" },
  ];
  return (
    <div
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-fg/5 flex flex-col h-full transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/*Logo */}
      <div className="p-6 pb-4">
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="text-lg font-medium tracking-tight text-fg flex items-center gap-2.5 w-fit hover:opacity-85 transition-opacity"
        >
          <img src="/logo.svg" alt="logo" className="size-6" />
          Scheduler
        </Link>
      </div>

      {/*Nav section label */}
      <div className="px-6 py-2">
        <span className="text-xs font-semibold text-muted uppercase tracking-widest">
          Menu
        </span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-sm transition-all duration-150 border ${isActive ? "bg-fg/10 text-fg border-fg/10" : "text-muted hover:bg-fg/5 border-transparent hover:text-fg"}`}
            >
              <item.icon
                className={`size-4.5 shrink-0 ${isActive ? "text-fg" : "text-muted"}`}
              />
              {item.name}
              {isActive && (
                <span className="ml-auto size-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--accent-purple)]" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="p-4 border-t border-fg/5">
        <div className="flex items-center gap-3 p-2 rounded-2xl hover:bg-fg/5 transition-colors">
          <div className="size-8 rounded-full bg-inverse text-inverse-fg flex items-center justify-center text-sm font-semibold shrink-0">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm text-fg truncate">{user?.name}</div>
            <div className="text-xs text-muted truncate">{user?.email}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="mt-1 flex items-center gap-2 px-4 py-2 w-full rounded-full text-sm text-muted hover:bg-danger/10 hover:text-danger transition-all duration-150"
        >
          <LogOutIcon className="size-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
