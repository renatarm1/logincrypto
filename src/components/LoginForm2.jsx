// src/components/LoginForm2.jsx
import { useState } from "react";
import { FiMail, FiLock } from "react-icons/fi";

export default function LoginForm2({ onLoginSuccess }) { // <-- Recibimos la prop aquí
  // 1. ESTADOS LADO IZQUIERDO
  const [emailInsecure, setEmailInsecure] = useState("");
  const [passwordInsecure, setPasswordInsecure] = useState("");

  // 2. ESTADOS LADO DERECHO
  const [emailSecure, setEmailSecure] = useState("");
  const [passwordSecure, setPasswordSecure] = useState("");

  // LOGIN INSEGURO (IZQUIERDA)
  const handleInsecureLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login-insecure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInsecure, password: passwordInsecure })
      });
      const data = await response.json();
      
      if (response.ok) {
        alert("🔓 " + data.message);
        onLoginSuccess(); // <-- ¡DISPARA EL ACCESO AL DASHBOARD!
      } else {
        alert("❌ " + data.error);
      }
    } catch (error) {
      alert("❌ Error al conectar al backend.");
    }
  };

  // LOGIN SEGURO (DERECHA)
  const handleSecureLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login-secure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailSecure, password: passwordSecure })
      });
      const data = await response.json();
      
      if (response.ok) {
        alert("🛡️ " + data.message);
        onLoginSuccess(); // <-- ¡DISPARA EL ACCESO AL DASHBOARD TAMBIÉN AQUÍ!
      } else {
        alert("❌ " + data.error);
      }
    } catch (error) {
      alert("❌ Error al conectar al backend.");
    }
  };

  return (
    <div className="w-full h-full bg-[#0a0a0c] rounded-3xl overflow-hidden flex relative text-white border border-gray-800/50 shadow-2xl [backface-visibility:hidden]">      
      {/* Lado Izquierdo: Contenido de Sign In 1 */}
      <div className="w-1/2 p-12 flex flex-col z-10">
        
        {/* Encabezado de la App */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-4 h-4 bg-[#2596be] rounded-full" />
          <span className="font-semibold text-base tracking-wide text-gray-200">Anywhere app.</span>
        </div>
        
        {/* Títulos y Subtítulos */}
        <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-2">(sin salt)</p>
        <h2 className="text-4xl font-black mb-3 text-white tracking-tight">Login inseguro<span className="text-[#2596be]">.</span></h2>
        <p className="text-sm text-gray-500 mb-10">New here? <a href="#" className="text-[#2596be] hover:underline font-medium">Create an account</a></p>

      {/* ======== LADO IZQUIERDO: LOGIN INSEGURO  ======== */}
      <form onSubmit={handleInsecureLogin} className="space-y-4">
            <div className="bg-[#1e2330]/60 p-4 rounded-xl border border-gray-800/80">
              <label className="block text-[10px] text-gray-400 uppercase tracking-wider">EMAIL</label>
              <div className="flex items-center justify-between mt-1">
                <input 
                  type="email" 
                  placeholder="tu-email@anywhere.co" 
                  value={emailInsecure}
                  onChange={(e) => setEmailInsecure(e.target.value)}
                  className="bg-transparent w-full text-sm outline-none text-white placeholder:text-gray-600" 
                  required
                />
                <FiMail className="text-gray-600 text-lg" />
              </div>
            </div>

            <div className="bg-[#1e2330]/60 p-4 rounded-xl border border-gray-800/80">
              <label className="block text-[10px] text-gray-400 uppercase tracking-wider">PASSWORD</label>
              <div className="flex items-center justify-between mt-1">
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={passwordInsecure}
                  onChange={(e) => setPasswordInsecure(e.target.value)}
                  className="bg-transparent w-full text-sm outline-none text-white placeholder:text-gray-600" 
                  required
                />
                <FiLock className="text-gray-600 text-lg" />
              </div>
            </div>

            <button type="submit" className="w-full mt-6 py-4 bg-[#2596be] hover:bg-[#1e7a9c] transition-colors rounded-2xl text-base font-semibold shadow-lg">
              Log In Inseguro
            </button>
          </form>
      </div>

      {/* Línea Divisoria Vertical */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1.5px] bg-gray-600/60 -translate-x-1/2" />

      {/* Lado Derecho: Contenido de Sign In 2 */}
      <div className="w-1/2 p-12 flex flex-col z-10">
        
        {/* Encabezado de la App */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-4 h-4 bg-[#2596be] rounded-full" />
          <span className="font-semibold text-base tracking-wide text-gray-200">Anywhere app.</span>
        </div>
        
        {/* Títulos y Subtítulos */}
        <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-2">(con salt automático)</p>
        <h2 className="text-4xl font-black mb-3 text-white tracking-tight">Login seguro<span className="text-[#2596be]">.</span></h2>
        <p className="text-sm text-gray-500 mb-10">New here? <a href="#" className="text-[#2596be] hover:underline font-medium">Create an account</a></p>

      {/* ======== LADO DERECHO: LOGIN SEGURO ========== */}
      <form onSubmit={handleSecureLogin} className="space-y-4">
            <div className="bg-[#1e2330]/60 p-4 rounded-xl border border-gray-800/80">
              <label className="block text-[10px] text-gray-400 uppercase tracking-wider">EMAIL</label>
              <div className="flex items-center justify-between mt-1">
                <input 
                  type="email" 
                  placeholder="tu-email@anywhere.co" 
                  value={emailSecure}
                  onChange={(e) => setEmailSecure(e.target.value)}
                  className="bg-transparent w-full text-sm outline-none text-white placeholder:text-gray-600" 
                  required
                />
                <FiMail className="text-gray-600 text-lg" />
              </div>
            </div>

            <div className="bg-[#1e2330]/60 p-4 rounded-xl border border-gray-800/80">
              <label className="block text-[10px] text-gray-400 uppercase tracking-wider">PASSWORD</label>
              <div className="flex items-center justify-between mt-1">
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={passwordSecure}
                  onChange={(e) => setPasswordSecure(e.target.value)}
                  className="bg-transparent w-full text-sm outline-none text-white placeholder:text-gray-600" 
                  required
                />
                <FiLock className="text-gray-600 text-lg" />
              </div>
            </div>

            <button type="submit" className="w-full mt-6 py-4 bg-[#2596be] hover:bg-[#1e7a9c] transition-colors rounded-2xl text-base font-semibold shadow-lg">
              Log In Seguro
            </button>
          </form>
      </div>

    </div>
  );
}