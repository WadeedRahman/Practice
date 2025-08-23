import { Routes, Route, useLocation } from "react-router-dom"
import NavBar from "./components/NavBar.jsx"
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Login from "./pages/Login.jsx"
import Welcome from "./pages/Welcome.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"
import OnboardingForm from "./pages/boarding.jsx"
import { Dashboard } from "./pages/Dashboard.jsx"
import { Sidebar } from "./components/sidebar.jsx"
import Callback from "./components/callback.jsx"

export default function App() {
  const location = useLocation()
  const isDashboard = location.pathname.startsWith("/dashboard")

  return (
    <div className={`bg-gray-50 min-h-screen ${isDashboard ? "flex" : ""}`}>
      {!isDashboard && <NavBar />}

      {isDashboard && <Sidebar />}

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/auth/callback" element={<Callback />} />
          <Route path="/onboarding" element={<OnboardingForm />} />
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
  )
}
