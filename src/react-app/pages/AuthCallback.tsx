import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";

export default function AuthCallbackPage() {
  const { exchangeCodeForSessionToken, user } = useAuth();
  const navigate = useNavigate();
console.log("🚀 AuthCallbackPage loaded");
  // ✅ STEP 1: Exchange token (VERY IMPORTANT)
  useEffect(() => {
    console.log("🔄 Exchanging token...");
    exchangeCodeForSessionToken();
  }, [exchangeCodeForSessionToken]);

  // ✅ STEP 2: Wait for user
  useEffect(() => {
    console.log("🔥 USER OBJECT:", user);

    if (!user) {
      console.log("⏳ User not ready yet...");
      return;
    }

    const userId = user.email;

    console.log("🆔 Extracted userId:", userId);

    if (userId) {
      localStorage.setItem("userId", userId);
      console.log("✅ SAVED userId:", userId);

      navigate("/dashboard", { replace: true });
    }
  }, [user, navigate]);

  return <div>Logging in...</div>;
}