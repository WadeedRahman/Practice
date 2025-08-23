import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { initSupabase } from "../lib/auth";
import { Loader2, AlertCircle } from "lucide-react";

export default function Callback() {
  const navigate = useNavigate();
  const supabase = initSupabase();
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const handleAuth = async () => {
      const redirectWithFallback = (path, fallbackMessage) => {
        setTimeout(() => {
          try {
            navigate(path);
          } catch (navError) {
            console.error("Navigation error:", navError);
            setErrorMessage(fallbackMessage);
          }
        }, 2000);
      };

      try {
        const hashParams = new URLSearchParams(
          window.location.hash.substring(1)
        );
        const access_token = hashParams.get("access_token");
        const refresh_token = hashParams.get("refresh_token");

        if (access_token && refresh_token) {
          try {
            const { error: setSessionError } = await supabase.auth.setSession({
              access_token,
              refresh_token,
            });
            if (setSessionError) throw setSessionError;
          } catch (err) {
            console.error("Error setting session:", err.message || err);
            setErrorMessage("Authentication failed. Redirecting to login...");
            redirectWithFallback(
              "/login",
              "Authentication failed. Please log in again."
            );
            return;
          }

          window.location.hash = "";
        }

        let sessionData;
        try {
          const { data, error } = await supabase.auth.getSession();
          if (error) throw error;
          sessionData = data;
        } catch (err) {
          console.error("Error fetching session:", err.message || err);
          setErrorMessage("Authentication failed. Redirecting to login...");
          redirectWithFallback(
            "/login",
            "Authentication failed. Please log in again."
          );
          return;
        }

        if (sessionData.session) {
          const user = sessionData.session.user;
          const userEmail = user?.email;

          let boarding;
          try {
            const { data: boardingData, error: boardingError } = await supabase
              .from("boardings")
              .select("id")
              .eq("email", userEmail)
              .maybeSingle();
            if (boardingError) throw boardingError;
            boarding = boardingData;
          } catch (err) {
            console.error(
              "Error fetching onboarding status:",
              err.message || err
            );
            setErrorMessage("Error loading onboarding status. Redirecting...");
            redirectWithFallback(
              "/onboarding",
              "Error loading onboarding status. Please visit onboarding manually."
            );
            return;
          }

          const shouldOnboard = !boarding;
          const target = shouldOnboard
            ? `/onboarding?email=${encodeURIComponent(userEmail || "")}`
            : "/dashboard";
          console.log("[auth] redirecting to", target);
          try {
            navigate(target, { replace: true });
          } catch (navError) {
            console.error("Navigation error:", navError);
            setErrorMessage(
              "Redirection failed. Please use the navigation menu."
            );
          }
        } else {
          setErrorMessage("No active session found. Redirecting to login...");
          redirectWithFallback(
            "/login",
            "No active session found. Please log in again."
          );
        }
      } catch (err) {
        console.error("Unexpected error during authentication:", err);
        setErrorMessage(
          "An unexpected error occurred. Redirecting to login..."
        );
        redirectWithFallback(
          "/login",
          "An unexpected error occurred. Please log in again."
        );
      }
    };

    handleAuth();
  }, [navigate, supabase]);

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
