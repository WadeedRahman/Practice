import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../lib/auth";
import { Loader2, AlertCircle } from "lucide-react";

export default function Callback() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const handleAuth = async () => {
      try {
        // ✅ Get current session (Supabase already stored it after magic link)
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;

        if (!session) {
          console.log("[auth] No active session found");
          setErrorMessage("No active session found. Redirecting to login...");
          setTimeout(() => navigate("/login", { replace: true }), 2000);
          return;
        }

        const userEmail = session.user?.email;
        console.log("[auth] User email:", userEmail);

        // Check if onboarding is needed
        const { data: boardingData, error: boardingError } = await supabase
          .from("boardings")
          .select("id")
          .eq("email", userEmail)
          .maybeSingle();

        if (boardingError) console.error("[auth] Boarding fetch error:", boardingError);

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
  }, [navigate]);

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
