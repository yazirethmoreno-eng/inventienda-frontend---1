/**
 * CampoFormulario.jsx
 * Componente reutilizable para un campo de formulario: etiqueta, control
 * (input o select) y mensaje de error. Recibe todo por props.
 */
function CampoFormulario({ etiqueta, nombre, tipo = 'text', valor, alCambiar, error, opciones, ...resto }) {
  const idCampo = `campo-${nombre}`
  return (
    <div className="campo">
      <label htmlFor={idCampo}>{etiqueta}</label>
      {opciones ? (
        <select id={idCampo} name={nombre} value={valor} onChange={alCambiar} aria-invalid={Boolean(error)}>
          <option value="">-- Seleccione --</option>
          {opciones.map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={idCampo}
          name={nombre}
          type={tipo}
          value={valor}
          onChange={alCambiar}
          aria-invalid={Boolean(error)}
          {...resto}
        />
      )}
      {error && <small className="texto-error">{error}</small>}
    </div>
  )
}

export default CampoFormulario
