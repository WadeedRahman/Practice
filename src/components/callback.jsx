import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import supabase from "../lib/auth";
import { Loader2, AlertCircle } from "lucide-react";

export default function Callback() {
  const navigate = useNavigate();
  const location = useLocation();
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const handleAuth = async () => {
      try {
        const searchParams = new URLSearchParams(location.search);
        const hashParams = new URLSearchParams(location.hash.replace(/^#/, ""));

        const errorDescription =
          searchParams.get("error_description") ||
          hashParams.get("error_description");
        if (errorDescription) {
          throw new Error(errorDescription);
        }

        const code =
          searchParams.get("code") ||
          hashParams.get("code") ||
          searchParams.get("token_hash") ||
          hashParams.get("token_hash");

        if (code) {
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          if (exchangeError) {
            throw exchangeError;
          }
          window.history.replaceState({}, document.title, location.pathname);
        }

        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();
        if (error) throw error;

        if (!session) {
          console.log("[auth] No active session found");
          setErrorMessage("No active session found. Redirecting to login...");
          setTimeout(() => navigate("/login", { replace: true }), 2000);
          return;
        }

        const userEmail = session.user?.email;
        console.log("[auth] User email:", userEmail);

        const { data: boardingData, error: boardingError } = await supabase
          .from("boardings")
          .select("id")
          .eq("email", userEmail)
          .maybeSingle();

        if (boardingError) {
          console.error("[auth] Boarding fetch error:", boardingError);
        }

        const shouldOnboard = !boardingData;
        const target = shouldOnboard
          ? `/onboarding?email=${encodeURIComponent(userEmail)}`
          : "/dashboard";

        console.log("[auth] Redirecting to:", target);
        navigate(target, { replace: true });
      } catch (err) {
        console.error("[auth] Authentication failed:", err);
        setErrorMessage("Authentication failed. Redirecting to login...");
        setTimeout(() => navigate("/login", { replace: true }), 2000);
      }
    };

    handleAuth();
  }, [location, navigate]);

  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <div className="bg-gray-50 rounded-2xl shadow-xl p-8 flex flex-col items-center space-y-4 w-80 text-center">
        {errorMessage ? (
          <>
            <AlertCircle className="h-10 w-10 text-red-500" />
            <h2 className="text-lg font-semibold text-gray-800">
              {errorMessage}
            </h2>
          </>
        ) : (
          <>
            <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-800">
              Signing in...
            </h2>
            <p className="text-sm text-gray-500">
              Please wait while we prepare your account.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
