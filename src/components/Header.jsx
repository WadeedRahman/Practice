import React from "react";
import { Menu, RefreshCw } from "lucide-react";

export const Header = ({ userName, onMenuToggle }) => {
  const handleRefresh = () => {
    window.location.reload();
  };

  const showMenuButton = typeof onMenuToggle === "function";

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {showMenuButton && (
            <button
              type="button"
              onClick={onMenuToggle}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 md:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <h2 className="text-xl font-semibold text-gray-800 sm:text-2xl">Hi {userName}.</h2>
        </div>
        <button
          onClick={handleRefresh}
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-600 shadow-sm transition-colors hover:text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>
    </header>
  );
};
