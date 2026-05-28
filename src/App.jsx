import { useState } from 'react'
import AuthCard from "./components/AuthCard";
import Dashboard from "./components/Dashboard";
import './App.css'

export default function App() {
 const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Pasamos esta función a las respuestas exitosas de tus logins
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="w-screen h-screen bg-[#0f1115] flex items-center justify-center p-4 overflow-hidden">
      {isAuthenticated ? (
        <Dashboard onLogout={() => setIsAuthenticated(false)} />
      ) : (
        // Mandamos la función hacia AuthCard
        <AuthCard onLoginSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}
