// src/components/AuthCard.jsx
import { useState } from "react";
import AuthSwitch from "./AuthSwitch";
import LoginForm1 from "./LoginForm1";
import LoginForm2 from "./LoginForm2";

export default function AuthCard({ onLoginSuccess }) {
  const [isForm2, setIsForm2] = useState(false);

  return (
    <div className="w-full max-w-5xl h-[85vh] max-h-[620px] flex flex-col items-center gap-4 p-2">
      <AuthSwitch isForm2={isForm2} setIsForm2={setIsForm2} />

      <div className="w-full flex-1 bg-[#13161c] rounded-3xl border border-gray-800/80 shadow-2xl relative overflow-hidden">
        
        {/* Formulario 1: Registro */}
        <div className={`absolute inset-0 w-full h-full transition-all duration-500 ${
          !isForm2 ? "opacity-100 pointer-events-auto z-20" : "opacity-0 pointer-events-none z-0"
        }`}>
          <LoginForm1 />
        </div>

        {/* Formulario 2: Logins */}
        <div className={`absolute inset-0 w-full h-full transition-all duration-500 ${
          isForm2 ? "opacity-100 pointer-events-auto z-20" : "opacity-0 pointer-events-none z-0"
        }`}>
          {/* Enviamos la prop a LoginForm2 */}
          <LoginForm2 onLoginSuccess={onLoginSuccess} /> 
        </div>

      </div>
    </div>
  );
}