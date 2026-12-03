import { Link, NavLink } from 'react-router-dom';

function Nav(){
    return (
        <header className="nav">
            <Link to='/' className="nav-logo">🎸 Conciertos</Link>

            <nav className="nav-links">
                <NavLink to='/bandas'>Bandas</NavLink>
                <NavLink to='/conciertos'>Conciertos</NavLink>
                <NavLink to='/login'>Iniciar sesión</NavLink>
                <NavLink to='/register'>Registrarme</NavLink>
            </nav>
        </header>
    )
}

export default Nav;