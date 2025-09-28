import { useEffect, useMemo, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import NavBar from "./components/NavBar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Welcome from "./pages/Welcome.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import OnboardingForm from "./pages/boarding.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import LearningModules from "./pages/LearningModules.jsx";
import LearningModuleDetail from "./pages/LearningModuleDetail.jsx";
import ModuleSectionFlow from "./pages/ModuleSectionFlow.jsx";
import { Sidebar } from "./components/sidebar.jsx";
import Callback from "./components/callback.jsx";
import { useAppLayout } from "./components/AppLayoutProvider.jsx";

const focusableSelectors =
  'a[href], area[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function App() {
  const location = useLocation();
  const { isSidebarOpen, closeSidebar } = useAppLayout();
  const drawerRef = useRef(null);

  const usesAppLayout = useMemo(
    () => ["/dashboard", "/learning-modules"].some((path) => location.pathname.startsWith(path)),
    [location.pathname]
  );

  useEffect(() => {
    if (!isSidebarOpen) {
      return undefined;
    }

    const drawer = drawerRef.current;
    if (!drawer) {
      return undefined;
    }

    const previouslyFocused = document.activeElement;
    const focusable = Array.from(drawer.querySelectorAll(focusableSelectors));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    (first || drawer).focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSidebar();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      if (event.shiftKey) {
        if (document.activeElement === first || document.activeElement === drawer) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isSidebarOpen, closeSidebar]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {!usesAppLayout && <NavBar />}

      <div className={usesAppLayout ? "flex min-h-screen" : ""}>
        {usesAppLayout && (
          <>
            <div className="hidden md:flex md:w-64 md:flex-col md:border-r md:border-gray-200 md:bg-white md:shadow-sm">
              <Sidebar />
            </div>

            <div
              className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-200 md:hidden ${
                isSidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              aria-hidden="true"
              onClick={closeSidebar}
            />

            <div
              ref={drawerRef}
              className={`fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] transform bg-white shadow-xl transition-transform duration-300 md:hidden ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
              role="dialog"
              aria-modal="true"
              aria-label="Primary navigation"
              tabIndex={-1}
            >
              <div className="relative flex h-full flex-col overflow-y-auto">
                <button
                  type="button"
                  onClick={closeSidebar}
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-colors hover:text-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  aria-label="Close navigation"
                >
                  <X className="h-5 w-5" />
                </button>
                <Sidebar className="border-r-0 border-transparent shadow-none" onNavigate={closeSidebar} />
              </div>
            </div>
          </>
        )}

        <div className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/auth/callback" element={<Callback />} />
            <Route path="/onboarding" element={<OnboardingForm />} />
            <Route
              path="/learning-modules"
              element={
                <ProtectedRoute>
                  <LearningModules />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learning-modules/:moduleId"
              element={
                <ProtectedRoute>
                  <LearningModuleDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/learning-modules/:moduleId/section-1"
              element={
                <ProtectedRoute>
                  <ModuleSectionFlow />
                </ProtectedRoute>
              }
            />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/welcome"
              element={
                <ProtectedRoute>
                  <Welcome />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}


