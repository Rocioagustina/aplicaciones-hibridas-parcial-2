import { useState } from "react";
import { registrarUsuario } from "../service/api.js";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  async function handleSubmitRegister(event) {
    event.preventDefault();
    setError("");
    setMensaje("");

    if (user.password !== user.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      await registrarUsuario(user.name, user.email, user.password);

      setMensaje("Usuario registrado correctamente");

      setUser({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      navigate("/login");
    } catch (error) {
      setError(error.message);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setUser({ ...user, [name]: value });
  }

  return (
    <section className="form-page auth-page">
      <div className="auth-heading">
        <p className="auth-eyebrow">TU PRÓXIMO RECITAL EMPIEZA ACÁ</p>
        <h1>Creá tu cuenta.</h1>
        <p className="auth-subtitle">Registrate y empezá a armar tu agenda de conciertos.</p>
      </div>

      <div className="auth-card">
        <form className="form" onSubmit={handleSubmitRegister}>
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Tu nombre"
            value={user.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="nombre@ejemplo.com"
            value={user.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Ingresá tu contraseña"
            value={user.password}
            onChange={handleChange}
            required
          />

          <label htmlFor="confirmPassword">Repetir contraseña</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirmá tu contraseña"
            value={user.confirmPassword}
            onChange={handleChange}
            required
          />

          <button className="btn" type="submit">
            Crear cuenta
          </button>
        </form>

        {mensaje && <p>{mensaje}</p>}
        {error && <p className="error">{error}</p>}

        <p className="auth-switch">
          ¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
