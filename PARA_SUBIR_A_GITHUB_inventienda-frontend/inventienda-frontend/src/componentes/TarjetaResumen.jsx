/**
 * TarjetaResumen.jsx
 * Tarjeta del panel de inicio que muestra un indicador (título y valor).
 */
function TarjetaResumen({ titulo, valor, destacado = false }) {
  return (
    <article className={`tarjeta tarjeta-resumen ${destacado ? 'destacado' : ''}`}>
      <h3>{titulo}</h3>
      <p className="valor">{valor}</p>
    </article>
  )
}

export default TarjetaResumen
