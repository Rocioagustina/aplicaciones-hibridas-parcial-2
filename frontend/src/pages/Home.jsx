import { Link } from 'react-router-dom'

function Home(){
    return (
        <section className="hero">
            <h1>Agenda de Conciertos 🎸</h1>
            <p>Consultá las bandas y sus próximos recitales.</p>

            <div className="hero-actions">
                <Link to='/bandas' className="btn">Ver bandas</Link>
                <Link to='/conciertos' className="btn btn-outline">Ver conciertos</Link>
            </div>
        </section>
    )
}

export default Home;