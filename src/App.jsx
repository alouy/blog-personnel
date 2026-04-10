import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Articles from "./pages/Articles";
import Friends from "./pages/Friends";
import Navbar from "./components/Navbar";
import "./index.css";

function AppContent() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [authPage, setAuthPage] = useState("login");

  if (!user) {
    return authPage === "login" ? (
      <Login onSwitch={() => setAuthPage("register")} />
    ) : (
      <Register onSwitch={() => setAuthPage("login")} />
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard": return <Dashboard />;
      case "articles": return <Articles />;
      case "friends": return <Friends />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
