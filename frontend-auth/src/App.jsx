import { useState, useCallback } from "react";
import Login from "./components/login";
import RegisterComponent from "./components/RegisterComponent";
import Productos from "./components/Productos";
import { useInactividad } from "./hooks/useInactividad";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [vistaAuth, setVistaAuth] = useState("login");

  const handleLogout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setVistaAuth("login");
  }, []);

  useInactividad(Boolean(token), 120000, handleLogout);

  if (token) {
    return <Productos onLogout={handleLogout} />;
  }

  return (
    <div>
      {vistaAuth === "login" ? (
        <>
          <Login onLoginSuccess={(nuevoToken) => setToken(nuevoToken)} />
          <button onClick={() => setVistaAuth("register")}>
            Crear cuenta nueva
          </button>
        </>
      ) : (
        <>
          <RegisterComponent onRegistroExitoso={() => setVistaAuth("login")} />
          <button onClick={() => setVistaAuth("login")}>
            Volver a iniciar sesión
          </button>
        </>
      )}
    </div>
  );
}

export default App;
