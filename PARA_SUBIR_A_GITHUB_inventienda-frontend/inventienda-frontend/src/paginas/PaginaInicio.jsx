/**
 * PaginaInicio.jsx
 * Panel de resumen del inventario. Calcula indicadores a partir de la
 * lista de productos usando useMemo (solo se recalculan si cambia la lista).
 */
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import TarjetaResumen from '../componentes/TarjetaResumen.jsx'
import { STOCK_MINIMO } from '../utilidades/constantes.js'
import { obtenerProductos } from '../servicios/servicioProductos.js'
import { formatearPrecio } from '../utilidades/validaciones.js'
import { useAutenticacion } from '../contexto/ContextoAutenticacion.jsx'

function PaginaInicio() {
  const { usuario } = useAutenticacion()
  const [productos] = useState(obtenerProductos)

  const resumen = useMemo(() => {
    const unidades = productos.reduce((total, p) => total + p.cantidad, 0)
    const valorTotal = productos.reduce((total, p) => total + p.precio * p.cantidad, 0)
    const stockBajo = productos.filter((p) => p.cantidad < STOCK_MINIMO)
    return { unidades, valorTotal, stockBajo }
  }, [productos])

  return (
    <section>
      <h1>Bienvenido(a), {usuario}</h1>
      <div className="rejilla-resumen">
        <TarjetaResumen titulo="Productos registrados" valor={productos.length} />
        <TarjetaResumen titulo="Unidades en inventario" valor={resumen.unidades} />
        <TarjetaResumen titulo="Valor del inventario" valor={formatearPrecio(resumen.valorTotal)} />
        <TarjetaResumen titulo="Productos con stock bajo" valor={resumen.stockBajo.length} destacado={resumen.stockBajo.length > 0} />
      </div>

      {resumen.stockBajo.length > 0 && (
        <div className="tarjeta">
          <h2>Productos por reabastecer</h2>
          <ul>
            {resumen.stockBajo.map((p) => (
              <li key={p.id}>
                {p.nombre}: quedan {p.cantidad} unidades
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link to="/productos" className="boton">
        Gestionar productos
      </Link>
    </section>
  )
}

export default PaginaInicio
