import { useState } from "react";
import Sidebar from "./Sidebar";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { MenuIcon } from "lucide-react";
import { ThemeToggle } from "../theme";
import { useAuth } from "../context/AuthContext";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/accounts": "Social Accounts",
  "/schedule": "Post Scheduler",
  "/ai-composer": "AI Composer",
};

const Layout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  const location = useLocation();

  const title = pageTitles[location.pathname] || "SocialAI";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="size-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // if (!getUser()) return <Navigate to="/login" replace />;

  return (
    <div className="relative flex h-screen bg-background text-fg">
      {/* Background decoration */}
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-50" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-glow blur-[120px] rounded-full pointer-events-none" />

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

      <div className="relative flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="px-4 md:px-8 pt-4">
          <div className="glass-panel rounded-full h-14 flex items-center px-4 md:px-6 gap-4">
            <button
              className="md:hidden p-2 -ml-2 text-muted hover:text-fg"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <MenuIcon className="size-6" />
            </button>
            <div className="flex-1 min-w-0">
              <h1 className="text-sm font-medium tracking-tight text-fg">
                {title}
              </h1>
              <p className="text-xs text-muted hidden sm:block">
                Manage and automate your social presence
              </p>
            </div>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 sm:p-6 md:p-8 xl:p-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
