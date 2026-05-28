import { useEffect, useState } from "react";
import { FiTrash2, FiLogOut, FiUsers } from "react-icons/fi";

export default function Dashboard({ onLogout }) {
  const [users, setUsers] = useState([]);

  // Cargar usuarios desde el backend
  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/users");
      const data = await response.json();
      if (response.ok) setUsers(data);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Función para eliminar usuario
  const handleDelete = async (email) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar a ${email}?`)) {
      try {
        const response = await fetch(`http://localhost:5000/api/users/${email}`, {
          method: "DELETE",
        });
        const data = await response.json();
        if (response.ok) {
          alert("🗑️ " + data.message);
          fetchUsers(); // Recargar la tabla
        } else {
          alert("❌ " + data.error);
        }
      } catch (error) {
        alert("❌ Error al conectar con el servidor.");
      }
    }
  };

  return (
    <div className="w-full max-w-5xl bg-[#13161c] rounded-3xl border border-gray-800 p-8 text-white shadow-2xl">
      {/* Encabezado del Panel */}
      <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-3">
          <FiUsers className="text-[#2596be] text-2xl" />
          <h2 className="text-2xl font-bold tracking-tight">Panel de Administración</h2>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 bg-red-600/20 hover:bg-red-600 hover:text-white transition-colors text-red-400 px-4 py-2 rounded-xl text-sm font-medium"
        >
          <FiLogOut /> Cerrar Sesión
        </button>
      </div>

      {/* Tabla de Usuarios */}
      <div className="overflow-x-auto rounded-xl border border-gray-800 bg-[#0a0a0c]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#1e2330] text-gray-400 text-xs uppercase tracking-wider border-b border-gray-800">
              <th className="p-4">Nombre</th>
              <th className="p-4">Correo Electrónico</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800 text-sm">
            {users.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-8 text-center text-gray-500">
                  No hay usuarios registrados en la base de datos.
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={index} className="hover:bg-[#1e2330]/30 transition-colors">
                  <td className="p-4 font-medium text-gray-200">{user.name || "N/A"}</td>
                  <td className="p-4 text-gray-400">{user.email}</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleDelete(user.email)}
                      className="p-2 bg-red-600/10 hover:bg-red-600/30 text-red-500 rounded-lg transition-colors inline-flex items-center justify-center"
                      title="Eliminar usuario"
                    >
                      <FiTrash2 className="text-base" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}