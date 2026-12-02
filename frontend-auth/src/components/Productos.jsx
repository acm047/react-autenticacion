import { useEffect, useState } from "react";
import api from "../services/api";
import CrearProducto from "./CrearProducto";
import AdminUsuarios from "./AdminUsuarios";

function Productos({ onLogout }) {
  const [productos, setProductos] = useState([]);
  const [vista, setVista] = useState("productos");
  const [busqueda, setBusqueda] = useState("");
  const [precioBusqueda, setPrecioBusqueda] = useState("");
  const role = localStorage.getItem("role");

  useEffect(() => {
    api.get("/productos").then((res) => setProductos(res.data));
  }, []);

  const handleEditar = async (prod) => {
    if (role !== "admin") return;
    const nombre = prompt("Nuevo nombre:", prod.nombre);
    const precio = prompt("Nuevo precio:", prod.precio);
    if (!nombre || precio === null) return;

    const res = await api.patch(`/productos/${prod.id}`, {
      nombre,
      precio: Number(precio),
    });
    setProductos((prev) => prev.map((p) => (p.id === prod.id ? res.data : p)));
  };

  const handleEliminar = async (id) => {
    if (role !== "admin") return;
    await api.delete(`/productos/${id}`);
    setProductos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    onLogout();
  };

  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      (precioBusqueda.trim() === "" ||
        String(p.precio).includes(precioBusqueda.trim()))
  );

  return (
    <div>
      <h2>Panel ({role})</h2>
      <button onClick={handleLogout}>Cerrar sesión</button>

      {role === "admin" && (
        <div>
          <button onClick={() => setVista("productos")}>Productos</button>
          <button onClick={() => setVista("usuarios")}>Usuarios</button>
        </div>
      )}

      {role === "admin" && vista === "usuarios" ? (
        <AdminUsuarios />
      ) : (
        <div>
          <CrearProducto
            onProductoCreado={(nuevo) => setProductos((prev) => [...prev, nuevo])}
          />

          <input
            placeholder="Buscar..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <input
            type="number"
            placeholder="Precio..."
            value={precioBusqueda}
            onChange={(e) => setPrecioBusqueda(e.target.value)}
          />

          <ul>
            {filtrados.map((prod) => (
              <li key={prod.id}>
                {prod.nombre} — ${prod.precio}
                {role === "admin" && (
                  <>
                    {" "}
                    <button onClick={() => handleEditar(prod)}>Editar</button>
                    <button onClick={() => handleEliminar(prod.id)}>
                      Eliminar
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Productos;