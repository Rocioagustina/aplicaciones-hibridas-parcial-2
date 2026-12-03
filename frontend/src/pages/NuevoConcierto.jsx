import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { obtenerBandas, crearConcierto } from "../service/api.js";

function NuevoConcierto() {
  const navigate = useNavigate();

  const [bandas, setBandas] = useState([]);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  const [concierto, setConcierto] = useState({
    name: "",
    date: "",
    city: "",
    venue: "",
    price: "0",
    band: "",
  });

  useEffect(() => {
    async function getBandas() {
      try {
        const result = await obtenerBandas();
        setBandas(result);
      } catch (error) {
        setError(error.message);
      }
    }

    getBandas();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setConcierto({
      ...concierto,
      [name]: value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      setGuardando(true);

      await crearConcierto({
        ...concierto,
        price: Number(concierto.price),
      });

      navigate("/conciertos");
    } catch (error) {
      setError(error.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="form-page">
      <h1>Sumar un concierto</h1>

      <p className="muted">
        ¿Conocés un recital que todavía no está en nuestra agenda? Compartilo con la comunidad.
      </p>

      <form className="card form" onSubmit={handleSubmit}>
        <label htmlFor="name">Nombre del concierto</label>
        <input
          type="text"
          id="name"
          name="name"
          value={concierto.name}
          onChange={handleChange}
          minLength={3}
          maxLength={128}
          required
        />

        <label htmlFor="band">Banda</label>
        <select id="band" name="band" value={concierto.band} onChange={handleChange} required>
          <option value="">Seleccioná una banda</option>

          {bandas.map((banda) => (
            <option key={banda._id} value={banda._id}>
              {banda.name}
            </option>
          ))}
        </select>

        <label htmlFor="date">Fecha</label>
        <input type="date" id="date" name="date" value={concierto.date} onChange={handleChange} required />

        <label htmlFor="city">Ciudad</label>
        <input type="text" id="city" name="city" value={concierto.city} onChange={handleChange} required />

        <label htmlFor="venue">Lugar</label>
        <input type="text" id="venue" name="venue" value={concierto.venue} onChange={handleChange} required />

        <label htmlFor="price">Precio</label>
        <input
          type="number"
          id="price"
          name="price"
          min="0"
          value={concierto.price}
          onChange={handleChange}
          required
        />

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : "Sumar concierto"}
        </button>
      </form>
    </section>
  );
}

export default NuevoConcierto;
