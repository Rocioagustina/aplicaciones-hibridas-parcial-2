import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Nav() {
  const { user, autenticado, logout } = useAuth();
  const navigate = useNavigate();

  function cerrarSesion() {
    logout();
    navigate("/login");
  }

  return (
    <header className="nav">
      <Link to="/" className="nav-logo">
        🎸 Conciertos
      </Link>

      <nav className="nav-links">
        <NavLink to="/bandas">Bandas</NavLink>
        <NavLink to="/conciertos">Conciertos</NavLink>

        {autenticado ? (
          <>
            <NavLink to="/conciertos/nuevo">Sumar concierto</NavLink>

            <span className="nav-user">Hola, {user?.name}</span>

            <button className="btn btn-outline btn-small" onClick={cerrarSesion}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Iniciar sesión</NavLink>
            <NavLink to="/register">Registrarme</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Nav;
