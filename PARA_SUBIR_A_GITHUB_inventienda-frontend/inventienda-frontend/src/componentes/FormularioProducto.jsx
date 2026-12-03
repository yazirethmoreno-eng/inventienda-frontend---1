/**
 * FormularioProducto.jsx
 * Formulario para crear o editar un producto. Si recibe "productoEditar"
 * carga sus datos (useEffect) y el botón cambia a "Guardar cambios".
 * Comunica el resultado al componente padre con la prop alGuardar.
 */
import { useEffect } from 'react'
import CampoFormulario from './CampoFormulario.jsx'
import { useFormulario } from '../hooks/useFormulario.js'
import { validarProducto } from '../utilidades/validaciones.js'
import { CATEGORIAS } from '../utilidades/constantes.js'

const VACIO = { nombre: '', categoria: '', precio: '', cantidad: '' }

function FormularioProducto({ productoEditar, alGuardar, alCancelar }) {
  const { valores, errores, manejarCambio, esValido, reiniciar } = useFormulario(VACIO, validarProducto)

  // Cuando cambia el producto a editar se cargan sus datos en el formulario
  useEffect(() => {
    reiniciar(productoEditar ? { ...productoEditar } : VACIO)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productoEditar])

  // Evento onSubmit: evita recargar la página, valida y envía los datos
  const manejarEnvio = (evento) => {
    evento.preventDefault()
    if (!esValido()) return
    alGuardar({
      ...valores,
      nombre: valores.nombre.trim(),
      precio: Number(valores.precio),
      cantidad: Number(valores.cantidad),
    })
    reiniciar(VACIO)
  }

  return (
    <form className="tarjeta formulario" onSubmit={manejarEnvio} noValidate>
      <h2>{productoEditar ? 'Editar producto' : 'Nuevo producto'}</h2>
      <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={valores.nombre} alCambiar={manejarCambio} error={errores.nombre} />
      <CampoFormulario
        etiqueta="Categoría"
        nombre="categoria"
        valor={valores.categoria}
        alCambiar={manejarCambio}
        error={errores.categoria}
        opciones={CATEGORIAS}
      />
      <CampoFormulario etiqueta="Precio (COP)" nombre="precio" tipo="number" min="0" valor={valores.precio} alCambiar={manejarCambio} error={errores.precio} />
      <CampoFormulario etiqueta="Cantidad" nombre="cantidad" tipo="number" min="0" valor={valores.cantidad} alCambiar={manejarCambio} error={errores.cantidad} />
      <div className="acciones">
        <button type="submit" className="boton">
          {productoEditar ? 'Guardar cambios' : 'Agregar producto'}
        </button>
        {productoEditar && (
          <button type="button" className="boton boton-secundario" onClick={alCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default FormularioProducto
