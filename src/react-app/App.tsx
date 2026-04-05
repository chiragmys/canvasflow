import { BrowserRouter as Router, Routes, Route } from "react-router";
// import { AuthProvider } from "@getmocha/users-service/react";
// import LandingPage from "@/react-app/pages/Landing";
// import LoginPage from "@/react-app/pages/Login";
// import AuthCallbackPage from "@/react-app/pages/AuthCallback";
import LandingPage from "./pages/Landing";
import LoginPage from "./pages/Login";
import AuthCallbackPage from "./pages/AuthCallback";
// import DashboardPage from "@/react-app/pages/Dashboard";
// import CanvasPage from "@/react-app/pages/Canvas";
// import JoinCanvasPage from "@/react-app/pages/JoinCanvas";
import DashboardPage from "./pages/Dashboard";
import CanvasPage from "./pages/Canvas";
import JoinCanvasPage from "./pages/JoinCanvas";
import { Toaster } from "react-hot-toast";
export default function App() {
  return (
    
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/canvas/:id" element={<CanvasPage />} />
          <Route path="/join" element={<JoinCanvasPage />} />
        </Routes>
        <Toaster position="top-right" reverseOrder={false} 
         toastOptions={{
    style: {
      background: "#1e293b", // dark background
      color: "#fff",
      borderRadius: "12px",
      padding: "12px 16px",
      fontSize: "14px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
    },
    success: {
      style: {
        background: "linear-gradient(135deg, #6366f1, #a855f7)",
      },
      iconTheme: {
        primary: "#fff",
        secondary: "#6366f1",
      },
    },
    error: {
      style: {
        background: "linear-gradient(135deg, #ef4444, #f97316)",
      },
      iconTheme: {
        primary: "#fff",
        secondary: "#ef4444",
      },
    },
  }}
        />
      </Router>
    
  );
}
