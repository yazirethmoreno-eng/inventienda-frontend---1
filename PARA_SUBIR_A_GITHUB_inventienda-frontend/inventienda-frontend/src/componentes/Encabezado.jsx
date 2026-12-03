/**
 * Encabezado.jsx
 * Barra de navegación superior. Muestra enlaces distintos según si hay
 * una sesión activa (renderizado condicional) y el botón de cerrar sesión.
 */
import { NavLink, useNavigate } from 'react-router-dom'
import { useAutenticacion } from '../contexto/ContextoAutenticacion.jsx'

function Encabezado() {
  const { usuario, cerrarSesion } = useAutenticacion()
  const navegar = useNavigate()

  const manejarCerrarSesion = () => {
    cerrarSesion()
    navegar('/login')
  }

  return (
    <header className="encabezado">
      <span className="logo">📦 InvenTienda</span>
      <nav className="menu">
        {usuario ? (
          <>
            <NavLink to="/" end>Inicio</NavLink>
            <NavLink to="/productos">Productos</NavLink>
            <span className="usuario-activo">Hola, {usuario}</span>
            <button className="boton boton-secundario" onClick={manejarCerrarSesion}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Iniciar sesión</NavLink>
            <NavLink to="/registro">Registrarse</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Encabezado
