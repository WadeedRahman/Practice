import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../lib/auth";
import { Loader2, AlertCircle } from "lucide-react";

export default function Callback() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    let isActive = true;

    const handleAuth = async () => {
      try {
        // Wait for Supabase to process the magic link
        const { error: urlError } = await supabase.auth.getSessionFromUrl({
          storeSession: true,
        });
        if (urlError) throw urlError;

        // Poll session until ready
        let session = null;
        const maxAttempts = 10; // Max 10 attempts (~5s total if interval 500ms)
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
          const { data, error } = await supabase.auth.getSession();
          if (error) throw error;
          if (data?.session) {
            session = data.session;
            break;
          }
          await new Promise((res) => setTimeout(res, 500));
        }

        if (!session) {
          setErrorMessage("No active session found. Redirecting to login...");
          setTimeout(() => navigate("/login", { replace: true }), 2000);
          return;
        }

        const userEmail = session.user?.email;
        if (!userEmail) {
          setErrorMessage("No email associated with account.");
          setTimeout(() => navigate("/login", { replace: true }), 2000);
          return;
        }

        const { data: boardingData, error: boardingError } = await supabase
          .from("boardings")
          .select("id")
          .eq("email", userEmail)
          .maybeSingle();

        if (boardingError) {
          console.error("Error fetching onboarding status:", boardingError);
          setErrorMessage("Error loading onboarding status. Redirecting...");
          setTimeout(() => navigate("/onboarding", { replace: true }), 2000);
          return;
        }

        const shouldOnboard = !boardingData;
        const target = shouldOnboard
          ? `/onboarding?email=${encodeURIComponent(userEmail)}`
          : "/dashboard";

        navigate(target, { replace: true });
      } catch (err) {
        console.error("Authentication failed:", err);
        setErrorMessage("Authentication failed. Redirecting to login...");
        setTimeout(() => navigate("/login", { replace: true }), 2000);
      }
    };

    handleAuth();

    return () => {
      isActive = false;
    };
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
  );
}
