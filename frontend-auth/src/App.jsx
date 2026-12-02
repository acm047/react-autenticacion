import { useState } from 'react';
import Login from './components/login';
import Productos from './components/Productos';

function App() {
  const [autenticado, setAutenticado] = useState(!!localStorage.getItem('token'));

  return (
    <div>
      {autenticado ? (
        <Productos onLogout={() => setAutenticado(false)} />
      ) : (
        <Login onLoginSuccess={() => setAutenticado(true)} />
      )}
    </div>
  );
}

export default App;