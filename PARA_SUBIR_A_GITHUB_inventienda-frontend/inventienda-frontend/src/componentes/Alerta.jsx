/**
 * Alerta.jsx
 * Muestra mensajes al usuario (éxito o error). Si no hay mensaje
 * no se renderiza nada.
 */
function Alerta({ tipo = 'error', mensaje, detalles = [] }) {
  if (!mensaje) return null
  return (
    <div className={`alerta alerta-${tipo}`} role="alert">
      <strong>{mensaje}</strong>
      {detalles.length > 0 && (
        <ul>
          {detalles.map((detalle) => (
            <li key={detalle}>{detalle}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Alerta
