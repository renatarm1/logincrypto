import { motion } from "framer-motion";

export default function AuthSwitch({ isForm2, setIsForm2 }) {
  return (
    <div className="relative flex bg-[#1e2330] p-1 rounded-full w-64 mx-auto mb-8 cursor-pointer select-none">
      {/* Fondo deslizante azul */}
      <motion.div
        className="absolute top-1 bottom-1 left-1 bg-[#2596be] rounded-full"
        animate={{
          left: isForm2 ? "50%" : "4px",
          right: isForm2 ? "4px" : "50%",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
      
      {/* Opción 1 */}
      <button
        onClick={() => setIsForm2(false)}
        className={`z-10 w-1/2 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
          !isForm2 ? "text-white" : "text-gray-400"
        }`}
      >
        Login 1
      </button>

      {/* Opción 2 */}
      <button
        onClick={() => setIsForm2(true)}
        className={`z-10 w-1/2 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
          isForm2 ? "text-white" : "text-gray-400"
        }`}
      >
        Login 2
      </button>
    </div>
  );
}