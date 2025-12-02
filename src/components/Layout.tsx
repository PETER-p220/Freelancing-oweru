import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "Overview" },
  { to: "/jobs", label: "Jobs" },
  { to: "/stores", label: "Stores & Products" },
  { to: "/messages", label: "Messaging" },
  { to: "/payments", label: "Payments & Escrow" },
  { to: "/reviews", label: "Reviews" },
  { to: "/admin", label: "Admin Panel" },
];

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-blue-800 text-emerald-900">
      <header className="border-b border-blue-700 bg-blue-800 text-white shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-white text-brand-DEFAULT flex items-center justify-center text-xs font-semibold shadow-sm">
              OP
            </div>
            <div>
              <div className="text-sm font-semibold text-white">
                Oweru Real Estate Marketplace
              </div>
              <div className="text-xs text-sky-100">
                Wazo Peak Technology Company Ltd (Mock)
              </div>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-xs text-sky-100">
            <div>P.O Box: 42098, Dar es Salaam</div>
            <div>Office: +255 (0) 763-200-680</div>
            <div>Email: hardware@wazopeak.com</div>
          </div>
        </div>
        <nav className="border-t border-blue-700 bg-blue-800">
          <div className="mx-auto max-w-6xl px-4 flex gap-4 overflow-x-auto text-xs font-medium text-white">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  [
                    "py-3 border-b-2 -mb-px whitespace-nowrap",
                    isActive
                      ? "border-white text-white font-semibold"
                      : "border-transparent text-blue-200 hover:text-white",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 bg-white min-h-[calc(100vh-200px)] rounded-t-lg shadow-lg">
        <Outlet />
      </main>
    </div>
  );
};


