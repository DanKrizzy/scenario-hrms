import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const staticLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/employees", label: "Employees", roles: ["admin"] },
  { to: "/departments", label: "Departments", roles: ["admin"] },
  { to: "/positions", label: "Positions", roles: ["admin"] },
  { to: "/reports", label: "Reports", roles: ["admin"] },
];

const Topnavbar = () => {
  const location = useLocation();
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate("/login");
  };

  const navClassName = "flex flex-col gap-1";

  const linkClassName = (active) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      active
        ? "bg-teal-50 text-teal-800"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  const navLinks = user
    ? staticLinks.filter((link) => !link.roles || link.roles.includes(user.role))
    : [];

  const sidebarContent = (
    <div className="flex h-full flex-col gap-6 px-4 py-5 sm:px-5 lg:px-6">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-teal-700">
          HR Management
        </p>
        <h1 className="text-lg font-semibold text-slate-900">HRMS</h1>
      </div>

      <nav className={navClassName}>
        {navLinks.map((link) => {
          const active = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={linkClassName(active)}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        {user && (
          <p className="text-xs text-slate-500">
            Signed in as {" "}
            <span className="font-medium text-slate-700">{user.username}</span>
          </p>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-teal-700">
              Inventory
            </p>
            <h1 className="truncate text-base font-semibold text-slate-900">
              HRMS
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          aria-label="Close navigation overlay"
        />
      )}

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white shadow-2xl transition-transform duration-200 ease-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {sidebarContent}
      </aside>
    </>
  );
};

export default Topnavbar;
