import { Link } from 'react-router-dom'

function NotFound(){
    return (
        <section className="hero">
            <h1>404</h1>
            <p>La página que buscás no existe.</p>
            <Link to='/' className="btn">Volver al inicio</Link>
        </section>
    )
}

export default NotFound;