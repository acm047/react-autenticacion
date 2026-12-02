import { useState } from 'react';
import api from '../services/api';
function CrearProducto({ onProductoCreado }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [mensaje, setMensaje] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');
    try {
      const response = await api.post('/productos', {
        nombre,
        precio: Number(precio),
      });
      setNombre('');
      setPrecio('');
      setMensaje('Producto guardado correctamente');
      if (onProductoCreado) {
        onProductoCreado(response.data);
      }
    } catch (err) {
      setMensaje('Error al crear el producto');
    }
  };
  return (
    <div>
      <h3>Nuevo producto</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Precio:</label>
          <input
            type="number"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
        </div>
        <button type="submit">Guardar</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}
export default CrearProducto;