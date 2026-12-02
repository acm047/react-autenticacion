import { useState } from "react";
import Login from "./components/login";
import RegisterComponent from "./components/RegisterComponent";
import Productos from "./components/Productos";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [vistaAuth, setVistaAuth] = useState("login");

  const handleLogout = () => {
    setToken(null);
    setVistaAuth("login");
  };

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