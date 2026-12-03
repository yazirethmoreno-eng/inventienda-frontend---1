/**
 * TablaProductos.jsx
 * Muestra la lista de productos en una tabla. Usa map() para crear una
 * fila por producto (cada una con su "key") y marca en rojo los productos
 * con pocas unidades. Los botones disparan eventos onClick hacia el padre.
 */
import { formatearPrecio } from '../utilidades/validaciones.js'
import { STOCK_MINIMO } from '../utilidades/constantes.js'

function TablaProductos({ productos, alEditar, alEliminar }) {
  if (productos.length === 0) {
    return <p className="tarjeta">No hay productos que coincidan con la búsqueda.</p>
  }

  return (
    <div className="tarjeta tabla-contenedor">
      <table className="tabla">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id} className={producto.cantidad < STOCK_MINIMO ? 'stock-bajo' : ''}>
              <td>{producto.nombre}</td>
              <td>{producto.categoria}</td>
              <td>{formatearPrecio(producto.precio)}</td>
              <td>{producto.cantidad}</td>
              <td className="acciones">
                <button className="boton boton-pequeno" onClick={() => alEditar(producto)}>
                  Editar
                </button>
                <button className="boton boton-pequeno boton-peligro" onClick={() => alEliminar(producto.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaProductos
