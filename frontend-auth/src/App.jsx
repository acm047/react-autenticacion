import { useState, useCallback, useEffect } from "react";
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

  // Si Axios detecta un 401 (token inválido/expirado), cerrar sesión limpiamente.
  useEffect(() => {
    const onAuthLogout = () => handleLogout();
    window.addEventListener("auth:logout", onAuthLogout);
    return () => window.removeEventListener("auth:logout", onAuthLogout);
  }, [handleLogout]);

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
