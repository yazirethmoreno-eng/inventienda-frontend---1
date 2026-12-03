/**
 * PaginaNoEncontrada.jsx
 * Se muestra cuando la ruta no existe (error 404).
 */
import { Link } from 'react-router-dom'

function PaginaNoEncontrada() {
  return (
    <section className="tarjeta centrado">
      <h1>404</h1>
      <p>La página que busca no existe.</p>
      <Link to="/" className="boton">
        Ir al inicio
      </Link>
    </section>
  )
}

export default PaginaNoEncontrada
