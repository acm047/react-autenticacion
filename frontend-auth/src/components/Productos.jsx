import { useEffect, useState } from 'react';
import api from '../services/api';
import CrearProducto from './CrearProducto';

function Productos({ onLogout }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [formEdicion, setFormEdicion] = useState({ nombre: '', precio: '' });

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const response = await api.get('/productos');
      setProductos(response.data);
      setError('');
    } catch (err) {
      setError('No autorizado o error al cargar los productos');
    }
  };

  const handleProductoCreado = (nuevoProducto) => {
    setProductos((prev) => [...prev, nuevoProducto]);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    onLogout();
  };

  // ---- Editar ----
  const empezarEdicion = (prod) => {
    setMensaje('');
    setEditandoId(prod.id);
    setFormEdicion({ nombre: prod.nombre, precio: String(prod.precio) });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormEdicion({ nombre: '', precio: '' });
  };

  const guardarEdicion = async (id) => {
    try {
      const payload = {
        nombre: formEdicion.nombre,
        precio: Number(formEdicion.precio),
      };
      const response = await api.patch(`/productos/${id}`, payload);
      setProductos((prev) => prev.map((p) => (p.id === id ? response.data : p)));
      cancelarEdicion();
      setMensaje('Producto actualizado');
    } catch (err) {
      setMensaje('Error al actualizar el producto');
    }
  };

  // ---- Eliminar ----
  const eliminarProducto = async (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    try {
      await api.delete(`/productos/${id}`);
      setProductos((prev) => prev.filter((p) => p.id !== id));
      if (editandoId === id) cancelarEdicion();
      setMensaje('Producto eliminado');
    } catch (err) {
      setMensaje('Error al eliminar el producto');
    }
  };

  return (
    <div>
      <h2>Productos</h2>
      <button onClick={handleLogout}>Cerrar sesión</button>

      <CrearProducto onProductoCreado={handleProductoCreado} />

      {mensaje && <p>{mensaje}</p>}
      {error && <p>{error}</p>}

      <ul>
        {productos.map((prod) => (
          <li key={prod.id}>
            {editandoId === prod.id ? (
              <span>
                <input
                  type="text"
                  value={formEdicion.nombre}
                  onChange={(e) => setFormEdicion((f) => ({ ...f, nombre: e.target.value }))}
                />
                <input
                  type="number"
                  value={formEdicion.precio}
                  onChange={(e) => setFormEdicion((f) => ({ ...f, precio: e.target.value }))}
                />
                <button onClick={() => guardarEdicion(prod.id)}>Guardar</button>
                <button onClick={cancelarEdicion}>Cancelar</button>
              </span>
            ) : (
              <span>
                {prod.nombre} — ${prod.precio}{' '}
                <button onClick={() => empezarEdicion(prod)}>Editar</button>
                <button onClick={() => eliminarProducto(prod.id)}>Eliminar</button>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Productos;
