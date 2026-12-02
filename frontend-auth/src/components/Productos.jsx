import { useEffect, useState } from 'react';
import api from '../services/api';

function Productos({ onLogout }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const response = await api.get('/productos');
        setProductos(response.data);
      } catch (err) {
        setError('No autorizado o error al cargar los productos');
      }
    };

    cargarProductos();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    onLogout();
  };

  return (
    <div>
      <h2>Productos</h2>
      <button onClick={handleLogout}>Cerrar sesión</button>
      {error && <p>{error}</p>}
      <ul>
        {productos.map((prod) => (
          <li key={prod.id}>
            {prod.nombre} — ${prod.precio}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Productos;