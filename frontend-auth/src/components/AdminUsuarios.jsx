import { useEffect, useState } from "react";
import api from "../services/api";
function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");
  const roleActual = localStorage.getItem("role");
  const cargarUsuarios = async () => {
    try {
      const res = await api.get("/users");
      setUsuarios(res.data);
    } catch (err) {
      setError("No se pudieron cargar los usuarios.");
    }
  };
  useEffect(() => {
    if (roleActual === "admin") {
      cargarUsuarios();
    }
  }, [roleActual]);
  if (roleActual !== "admin") {
    return <p>Acceso denegado: solo administradores.</p>;
  }
  const handleCambiarRol = async (id, nuevoRole) => {
    try {
      const res = await api.patch(`/users/${id}`, { role: nuevoRole });
      setUsuarios((prev) =>
        prev.map((u) => (u.id === id ? { ...u, role: res.data.role } : u))
      );
    } catch (err) {
      setError("Error al actualizar el rol.");
    }
  };
  const handleEliminar = async (id) => {
    try {
      await api.delete(`/users/${id}`);
      setUsuarios((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      setError("Error al eliminar el usuario.");
    }
  };
  return (
    <div>
      <h3>Administración de usuarios</h3>
      {error && <p>{error}</p>}
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.email}</td>
              <td>
                <select
                  value={u.role || "user"}
                  onChange={(e) => handleCambiarRol(u.id, e.target.value)}
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td>
                <button onClick={() => handleEliminar(u.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default AdminUsuarios;