import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const [mensaje, setMensaje] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname || "/";

  async function handleSubmitLogin(event) {
    event.preventDefault();
    setCargando(true);
    setMensaje("");

    try {
      await login(email, password);
      navigate(destino, { replace: true });
    } catch (error) {
      console.error(error);
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="form-page auth-page">
      <div className="auth-heading">
        <p className="auth-eyebrow">TU AGENDA DE CONCIERTOS TE ESPERA</p>

        <h1>¡Qué bueno verte!</h1>

        <p className="auth-subtitle">Iniciá sesión y seguí disfrutando de la música.</p>
      </div>

      <div className="auth-card">
        <form className="form" onSubmit={handleSubmitLogin}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="nombre@ejemplo.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            placeholder="Ingresá tu contraseña"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button className="btn" disabled={cargando} type="submit">
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        {mensaje && <p className="error">{mensaje}</p>}

        <p className="auth-switch">
          ¿Todavía no tenés una cuenta? <Link to="/register">Registrate</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
