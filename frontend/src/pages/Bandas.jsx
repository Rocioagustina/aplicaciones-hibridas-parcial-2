import { useState, useEffect } from "react";
import { obtenerBandas } from "../service/api.js";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Bandas() {
  const [bandas, setBandas] = useState([]);
  const [error, setError] = useState("");
  const { autenticado } = useAuth();

  useEffect(() => {
    async function getBandas() {
      try {
        const result = await obtenerBandas();
        setBandas(result);
      } catch (error) {
        console.log(error);
        setError("No pudimos obtener las bandas :(");
      }
    }

    getBandas();
  }, []);

  return (
    <section>
      <h1>Bandas</h1>
      {autenticado && <Link to="/bandas/nueva" className="btn">+ Nueva banda</Link>}
      <p className="muted">Explorá las bandas de nuestra agenda.</p>

      {error && <p className="error">{error}</p>}

      <div className="grid">
        {bandas.map((banda) => (
          <article className="card" key={banda._id}>
            <span className="badge">{banda.genre}</span>
            <h3>{banda.name}</h3>
            <p>País: {banda.country}</p>
          </article>
        ))}
      </div>

      {!error && bandas.length === 0 && <p>Todavía no hay bandas para mostrar.</p>}
    </section>
  );
}

export default Bandas;
