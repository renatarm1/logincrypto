import { useState } from "react";
import { FiUser, FiMail, FiLock } from "react-icons/fi"; // npm install react-icons

export default function LoginForm1() {
  // 2. Crea los estados para capturar los datos del formulario
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState(""); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 3. Esta es la función que se conecta al Backend
  const handleRegister = async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, lastname, email, password }) // Enviamos los datos
      });

      const data = await response.json();
      
      if (response.ok) {
        alert("🎉 " + data.message);
      } else {
        alert("❌ " + data.error);
      }
    } catch (error) {
      alert("❌ No se pudo conectar con el servidor backend.");
    }
  };

  return (
    <div className="w-full h-full bg-[#13161c] rounded-3xl overflow-hidden flex relative text-white border border-gray-800 shadow-2xl">
      {/* Lado Izquierdo: Formulario */}
      <div className="w-1/2 p-12 flex flex-col justify-between z-10">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-4 h-4 bg-[#2596be] rounded-full" />
            <span className="font-semibold tracking-wide">Anywhere app.</span>
          </div>
          
          <h2 className="text-3xl font-bold mb-1">Create new account<span className="text-[#2596be]">.</span></h2>
          <p className="text-sm text-gray-400 mb-8">Already A Member? <a href="#" className="text-[#2596be] hover:underline">Log In</a></p>

          {/* 4. ASOCIA la función al evento onSubmit del formulario */}
          <form onSubmit={handleRegister} className="space-y-4">
            {/* Contenedor Flex original para nombres */}
            <div className="flex gap-4">
              <div className="flex-1 bg-[#1e2330] p-3 rounded-xl border border-gray-800">
                <label className="block text-[10px] text-gray-400 uppercase">First name</label>
                <div className="flex items-center justify-between mt-1">
                  <input 
                    type="text" 
                    placeholder="Michał" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-transparent w-full text-sm outline-none text-white" 
                    required
                  />
                  <FiUser className="text-gray-500" />
                </div>
              </div>

              <div className="flex-1 bg-[#1e2330] p-3 rounded-xl border border-gray-800">
                <label className="block text-[10px] text-gray-400 uppercase">Last name</label>
                <div className="flex items-center justify-between mt-1">
                  <input 
                    type="text" 
                    placeholder="Masiak" 
                    value={lastname}
                    onChange={(e) => setLastname(e.target.value)}
                    className="bg-transparent w-full text-sm outline-none text-white" 
                    required
                  />
                  <FiUser className="text-gray-500" />
                </div>
              </div>
            </div>

            <div className="bg-[#1e2330] p-3 rounded-xl border border-gray-800">
              <label className="block text-[10px] text-gray-400 uppercase">Email</label>
              <div className="flex items-center justify-between mt-1">
                <input 
                  type="email" 
                  placeholder="michal.masiak@anywhere.co" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent w-full text-sm outline-none text-white" 
                  required
                />
                <FiMail className="text-gray-500" />
              </div>
            </div>

            <div className="bg-[#1e2330] p-3 rounded-xl border border-gray-800">
              <label className="block text-[10px] text-gray-400 uppercase">Password</label>
              <div className="flex items-center justify-between mt-1">
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-transparent w-full text-sm outline-none text-white" 
                  required
                />
                <FiLock className="text-gray-500" />
              </div>
            </div>

            {/* Botones dentro del flujo del formulario */}
            <div className="flex gap-4 pt-4">
              <button type="button" className="flex-1 py-3 bg-[#2d323f] hover:bg-[#383e4e] transition-colors rounded-xl text-sm font-medium">
                Change method
              </button>
              <button type="submit" className="flex-1 py-3 bg-[#2596be] hover:bg-[#1e7a9c] transition-colors rounded-xl text-sm font-medium shadow-lg shadow-[#2596be]/20">
                Create account
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Lado Derecho: Imagen con recorte orgánico mediante SVG Mask */}
      <div className="w-1/2 h-full absolute right-0 top-0 bottom-0 overflow-hidden pointer-events-none">
        <div 
          className="w-full h-full bg-cover bg-center opacity-40 bg-[url('/src/assets/background.webp')]"
          style={{
            clipPath: "polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%, 15% 70%, 5% 40%)" // Simulación de curva orgánica
          }}
        />
        {/* Logo inferior derecho */}
        <div className="absolute bottom-12 right-12 text-2xl font-black tracking-tighter opacity-80">
          .\\\`
        </div>
      </div>
    </div>
  );
}