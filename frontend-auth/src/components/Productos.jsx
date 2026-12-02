import { useEffect, useState } from "react";
import api from "../services/api";
import CrearProducto from "./CrearProducto";
import AdminUsuarios from "./AdminUsuarios";
import HistorialAuditoria from "./HistorialAuditoria";

function Productos({ onLogout }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");
  const [vista, setVista] = useState("productos");
  const [busqueda, setBusqueda] = useState("");
  const [precioMax, setPrecioMax] = useState("");
  const [logs, setLogs] = useState(() => {
    const guardado = localStorage.getItem("historial_auditoria");
    return guardado ? JSON.parse(guardado) : [];
  });
  const role = localStorage.getItem("role");

  useEffect(() => {
    localStorage.setItem("historial_auditoria", JSON.stringify(logs));
  }, [logs]);

  const registrarLog = (detalle) => {
    const nuevoLog = {
      id: Date.now(),
      hora: new Date().toLocaleTimeString(),
      actor: role || "usuario",
      detalle,
    };
    setLogs((prev) => [nuevoLog, ...prev]);
  };

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const response = await api.get("/productos");
        setProductos(response.data);
      } catch (err) {
        setError("No autorizado o error al cargar los productos");
      }
    };

    cargarProductos();
  }, []);

  const handleProductoCreado = (nuevoProducto) => {
    setProductos((prev) => [...prev, nuevoProducto]);
    registrarLog(`Creó el producto "${nuevoProducto.nombre}"`);
  };

  const handleEditar = async (prod) => {
    if (role !== "admin") return;

    const nuevoNombre = prompt("Nuevo nombre:", prod.nombre);
    const nuevoPrecio = prompt("Nuevo precio:", prod.precio);
    if (!nuevoNombre || nuevoPrecio === null) return;

    try {
      const res = await api.patch(`/productos/${prod.id}`, {
        nombre: nuevoNombre,
        precio: Number(nuevoPrecio),
      });

      setProductos((prev) =>
        prev.map((item) => (item.id === prod.id ? res.data : item))
      );
      registrarLog(`Editó el producto "${res.data.nombre}" (ID ${prod.id})`);
    } catch (err) {
      setError("No se pudo actualizar el producto.");
    }
  };

  const handleEliminar = async (id, nombre) => {
    if (role !== "admin") return;

    const confirmar = window.confirm(`¿Eliminar el producto "${nombre}"?`);
    if (!confirmar) return;

    try {
      await api.delete(`/productos/${id}`);
      setProductos((prev) => prev.filter((item) => item.id !== id));
      registrarLog(`Eliminó el producto "${nombre}" (ID ${id})`);
    } catch (err) {
      setError("No se pudo eliminar el producto.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    onLogout();
  };

  const productosFiltrados = productos.filter((prod) => {
    const coincideNombre = prod.nombre
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());
    const coincidePrecio =
      precioMax === "" ? true : Number(prod.precio) <= Number(precioMax);
    return coincideNombre && coincidePrecio;
  });

  return (
    <div>
      <h2>Panel ({role})</h2>
      <p>
        Productos cargados: <strong>{productos.length}</strong> | Acciones en
        historial: <strong>{logs.length}</strong>
      </p>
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
          <h3>Productos</h3>
          <CrearProducto onProductoCreado={handleProductoCreado} />

          <div>
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <input
              type="number"
              placeholder="Precio máximo..."
              value={precioMax}
              onChange={(e) => setPrecioMax(e.target.value)}
            />
            {(busqueda || precioMax !== "") && (
              <button
                onClick={() => {
                  setBusqueda("");
                  setPrecioMax("");
                }}
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {error && <p>{error}</p>}
          <ul>
            {productosFiltrados.map((prod) => (
              <li key={prod.id}>
                {prod.nombre} — ${prod.precio}
                {role === "admin" && (
                  <>
                    {" "}
                    <button onClick={() => handleEditar(prod)}>Editar</button>
                    <button
                      onClick={() => handleEliminar(prod.id, prod.nombre)}
                    >
                      Eliminar
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
          {productosFiltrados.length === 0 && (
            <p>No hay productos que coincidan con el filtro.</p>
          )}
        </div>
      )}

      <HistorialAuditoria
        logs={logs}
        onLimpiar={() => {
          setLogs([]);
          localStorage.removeItem("historial_auditoria");
        }}
      />
    </div>
  );
}

export default Productos;