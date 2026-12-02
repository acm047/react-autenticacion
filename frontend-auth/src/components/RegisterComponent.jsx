import { useState } from "react";
import api from "../services/api";

function RegisterComponent({ onRegistroExitoso }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");

    try {
      const resUsuarios = await api.get("/users");
      const correoExiste = resUsuarios.data.some(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );

      if (correoExiste) {
        setError("El correo ya está registrado.");
        return;
      }

      await api.post("/register", {
        email: email.trim(),
        password,
        role,
      });

      setMensaje("Usuario registrado correctamente.");
      setEmail("");
      setPassword("");
      setRole("user");

      if (onRegistroExitoso) {
        onRegistroExitoso();
      }
    } catch (err) {
      setError("Error al registrar el usuario.");
    }
  };

  return (
    <div>
      <h3>Registro de usuario</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Correo:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Rol:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
        </div>
        <button type="submit">Registrar</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
      {error && <p>{error}</p>}
    </div>
  );
}

export default RegisterComponent;