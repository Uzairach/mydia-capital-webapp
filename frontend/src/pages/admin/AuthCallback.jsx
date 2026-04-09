import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const AuthCallback = () => {
  const { processGoogleCallback } = useAuth();
  const navigate = useNavigate();
  const hasProcessed = useRef(false);

  useEffect(() => {
    // Use ref to prevent double processing in StrictMode
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const processAuth = async () => {
      // Extract session_id from URL hash
      const hash = window.location.hash;
      const params = new URLSearchParams(hash.substring(1));
      const sessionId = params.get("session_id");

      if (!sessionId) {
        toast.error("Authentication failed - no session ID");
        navigate("/admin/login", { replace: true });
        return;
      }

      try {
        const result = await processGoogleCallback(sessionId);
        
        // Check if user is admin
        if (result.user?.role !== "admin") {
          toast.error("Access denied. Admin privileges required.");
          navigate("/admin/login", { replace: true });
          return;
        }

        toast.success("Login successful");
        navigate("/admin", { replace: true, state: { user: result.user } });
      } catch (error) {
        console.error("Auth callback error:", error);
        toast.error("Authentication failed");
        navigate("/admin/login", { replace: true });
      }
    };

    processAuth();
  }, [processGoogleCallback, navigate]);

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#006341] mx-auto mb-4" />
        <p className="text-gray-600">Completing authentication...</p>
      </div>
    </div>
  );
};

export default AuthCallback;
