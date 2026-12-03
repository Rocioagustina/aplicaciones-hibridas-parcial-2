import { useState, useEffect } from "react";
import { obtenerConciertos } from "../service/api.js";

function Conciertos() {
  const [conciertos, setConciertos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getConciertos() {
      try {
        const result = await obtenerConciertos();
        setConciertos(result);
      } catch (error) {
        console.log(error);
        setError("No pudimos obtener los conciertos :(");
      }
    }

    getConciertos();
  }, []);

  return (
    <section>
      <h1>Conciertos</h1>
      <p className="muted">Descubrí los recitales de nuestra agenda.</p>

      {error && <p className="error">{error}</p>}

      <div className="grid">
        {conciertos.map((concierto) => (
          <article className="card concert-card" key={concierto._id}>
            <span className="concert-tag">{concierto.band?.name}</span>

            <h3>{concierto.name}</h3>

            <div className="concert-details">
              <p>
                <span className="concert-label">Fecha</span>
                {new Date(concierto.date).toLocaleDateString("es-AR", {
                  timeZone: "UTC",
                })}
              </p>

              <p>
                <span className="concert-label">Ciudad</span>
                {concierto.city}
              </p>

              <p>
                <span className="concert-label">Lugar</span>
                {concierto.venue}
              </p>
            </div>

            <div className="concert-price">
              <span>Precio</span>
              <strong>${concierto.price}</strong>
            </div>
          </article>
        ))}
      </div>

      {!error && conciertos.length === 0 && <p>Todavía no hay conciertos para mostrar.</p>}
    </section>
  );
}

export default Conciertos;
