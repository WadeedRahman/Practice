import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { initSupabase } from "../lib/auth";
import { Loader2, AlertCircle } from "lucide-react";

export default function Callback() {
  const navigate = useNavigate();
  const supabase = useMemo(() => initSupabase(), []);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    let isActive = true;
        const timeoutId = setTimeout(() => {
      if (!isActive) return;
      isActive = false;
      setErrorMessage("Authentication timed out. Redirecting to login...");
      try {
        navigate("/login", { replace: true });
      } catch (navError) {
        console.error("Navigation error:", navError);
      }
    }, 15000);
    const handleAuth = async () => {
      const redirectWithFallback = (path, fallbackMessage) => {
        clearTimeout(timeoutId);
        setTimeout(() => {
          if (!isActive) return;
          try {
            navigate(path, { replace: true });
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
        const searchParams = new URLSearchParams(window.location.search);
        const access_token =
          hashParams.get("access_token") || searchParams.get("access_token");
        const refresh_token =
          hashParams.get("refresh_token") || searchParams.get("refresh_token");
        const code = searchParams.get("code");
        const token_hash = searchParams.get("token_hash");

        if (access_token && refresh_token) {
          const { error: setSessionError } = await supabase.auth.setSession({
            access_token,
            refresh_token,
          });
          if (setSessionError) {
            throw setSessionError;
          }

          window.location.hash = "";
          window.history.replaceState({}, "", window.location.pathname);
        } else if (code || token_hash) {
          if (code) {
            const { error: exchangeError } =
              await supabase.auth.exchangeCodeForSession(code);
            if (exchangeError) throw exchangeError;
          } else {
            const { error: urlError } = await supabase.auth.getSessionFromUrl({
              storeSession: true,
            });
            if (urlError) throw urlError;
          }

          window.location.hash = "";
          const cleanedUrl = new URL(window.location.href);
          cleanedUrl.searchParams.delete("code");
          cleanedUrl.searchParams.delete("token_hash");
          window.history.replaceState({}, "", cleanedUrl.pathname + cleanedUrl.search);
        }

        const { data, error } = await supabase.auth.getSession();
        if (error) {
          throw error;
        }
        if (!data?.session) {
          setErrorMessage("No active session found. Redirecting to login...");
          redirectWithFallback(
            "/login",
            "No active session found. Please log in again."
          );
          return;
        }

        const userEmail = data.session.user?.email;
        if (!userEmail) {
          setErrorMessage("No email associated with account.");
          redirectWithFallback(
            "/login",
            "No email found for account. Please log in again."
          );
          return;
        }

        const { data: boardingData, error: boardingError } = await supabase
          .from("boardings")
          .select("id")
          .eq("email", userEmail)
          .maybeSingle();
        if (boardingError) {
          console.error(
            "Error fetching onboarding status:",
            boardingError.message || boardingError
          );
          setErrorMessage("Error loading onboarding status. Redirecting...");
          redirectWithFallback(
            "/onboarding",
            "Error loading onboarding status. Please visit onboarding manually."
          );
          return;
        }

        const shouldOnboard = !boardingData;
        const target = shouldOnboard
          ? `/onboarding?email=${encodeURIComponent(userEmail)}`
          : "/dashboard";
        console.log("[auth] redirecting to", target);
        try {
          clearTimeout(timeoutId);
          navigate(target, { replace: true });
        } catch (navError) {
          console.error("Navigation error:", navError);
          setErrorMessage(
            "Redirection failed. Please use the navigation menu."
          );
        }
      } catch (err) {
        console.error("Unexpected error during authentication:", err);
        setErrorMessage(
          "Authentication failed. Redirecting to login..."
        );
        redirectWithFallback(
          "/login",
          "Authentication failed. Please log in again."
        );
      }
    };

    handleAuth();
    return () => {
      isActive = false;
      clearTimeout(timeoutId);
    };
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
