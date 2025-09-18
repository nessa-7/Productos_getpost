import {Link} from 'react-router-dom'

function Nav(){
    return(
        <div>
            <nav>
                <Link to="/">Productos</Link>
                <Link to="/crearproducto">Crear Producto</Link>
            </nav>
        </div>
    )
}

export default Nav