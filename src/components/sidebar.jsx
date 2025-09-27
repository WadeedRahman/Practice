import React from "react";
import { Upload, Settings, LogOut, Book, Briefcase, MessageSquare } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { DASHBOARD_URL, VITE_BASE_URL } from "../lib/env";

const baseNavLinkClasses =
  "w-full inline-flex items-center justify-start text-left px-3 py-2 text-sm font-medium rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500";

export const Sidebar = ({ className = "", onNavigate }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: "learning-modules", label: "Learning Modules", icon: Book, path: "/learning-modules" },
    { id: "interview", label: "Prepare for Upcoming Interview", icon: Briefcase },
    { id: "negotiate", label: "Negotiate", icon: MessageSquare },
  ];

  const bottomItems = [
    { id: "upload", label: "Upload Resume", icon: Upload },
    { id: "settings", label: "Settings", icon: Settings },
    {
      id: "signout",
      label: "Sign Out",
      icon: LogOut,
      onClick: () => {
        localStorage.clear();
        navigate("/login", { replace: true });
      },
    },
  ];

  const handleNavigate = () => {
    if (onNavigate) {
      onNavigate();
    }
  };

  const brandClassName = "text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500";
  let brandDestination = { type: "internal", value: "/dashboard" };

  try {
    const targetUrl = new URL(DASHBOARD_URL);
    const baseUrl = new URL(VITE_BASE_URL);
    if (targetUrl.origin === baseUrl.origin) {
      const normalizedPath = [targetUrl.pathname, targetUrl.search, targetUrl.hash].join("") || "/dashboard";
      brandDestination = { type: "internal", value: normalizedPath };
    } else {
      brandDestination = { type: "external", value: targetUrl.toString() };
    }
  } catch (error) {
    console.warn("Invalid dashboard URL configuration; defaulting to internal dashboard route.", error);
  }

  const brandNode =
    brandDestination.type === "internal" ? (
      <Link to={brandDestination.value} className={brandClassName} onClick={handleNavigate}>
        Navryt
      </Link>
    ) : (
      <a href={brandDestination.value} className={brandClassName}>
        Navryt
      </a>
    );

  return (
    <div
      className={`w-64 h-full min-h-full bg-white shadow-sm border-r border-gray-200 flex flex-col ${className}`.trim()}
    >
      <div className="p-6">{brandNode}</div>

      <div className="px-4 mb-8">
        <p className="text-sm font-medium text-gray-500 mb-4">Menu</p>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            if (item.path) {
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={handleNavigate}
                  className={({ isActive }) =>
                    [
                      baseNavLinkClasses,
                      isActive
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                    ].join(" ")
                  }
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.label}
                </NavLink>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.onClick) {
                    item.onClick();
                  }
                  handleNavigate();
                }}
                className={`${baseNavLinkClasses} text-gray-600 hover:bg-gray-50 hover:text-gray-900`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto px-4 pb-6">
        <div className="space-y-2">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.onClick) {
                    item.onClick();
                  }
                  handleNavigate();
                }}
                className={`${baseNavLinkClasses} text-gray-600 hover:bg-gray-50 hover:text-gray-900`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
