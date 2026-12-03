/**
 * PaginaProductos.jsx
 * Módulo de gestión de productos (crear, listar, buscar, editar y eliminar).
 * Es el componente "contenedor": guarda el estado y pasa datos y funciones
 * a los componentes hijos FormularioProducto y TablaProductos.
 */
import { useEffect, useState } from 'react'
import FormularioProducto from '../componentes/FormularioProducto.jsx'
import TablaProductos from '../componentes/TablaProductos.jsx'
import Alerta from '../componentes/Alerta.jsx'
import { obtenerProductos, guardarProductos, generarId } from '../servicios/servicioProductos.js'

function PaginaProductos() {
  const [productos, setProductos] = useState(obtenerProductos)
  const [productoEditar, setProductoEditar] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [mensaje, setMensaje] = useState('')

  // Cada vez que cambia la lista se guarda en el almacenamiento
  useEffect(() => {
    guardarProductos(productos)
  }, [productos])

  const manejarGuardar = (datos) => {
    if (productoEditar) {
      setProductos((lista) => lista.map((p) => (p.id === productoEditar.id ? { ...datos, id: p.id } : p)))
      setMensaje(`Producto "${datos.nombre}" actualizado`)
      setProductoEditar(null)
    } else {
      setProductos((lista) => [...lista, { ...datos, id: generarId(lista) }])
      setMensaje(`Producto "${datos.nombre}" agregado`)
    }
  }

  const manejarEliminar = (id) => {
    setProductos((lista) => lista.filter((p) => p.id !== id))
    if (productoEditar?.id === id) setProductoEditar(null)
    setMensaje('Producto eliminado')
  }

  // Filtro por nombre o categoría (sin distinguir mayúsculas)
  const texto = busqueda.trim().toLowerCase()
  const productosFiltrados = productos.filter(
    (p) => p.nombre.toLowerCase().includes(texto) || p.categoria.toLowerCase().includes(texto),
  )

  return (
    <section>
      <h1>Gestión de productos</h1>
      <Alerta tipo="exito" mensaje={mensaje} />
      <div className="dos-columnas">
        <FormularioProducto productoEditar={productoEditar} alGuardar={manejarGuardar} alCancelar={() => setProductoEditar(null)} />
        <div>
          <input
            type="search"
            className="buscador"
            placeholder="Buscar por nombre o categoría..."
            aria-label="Buscar productos"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <TablaProductos productos={productosFiltrados} alEditar={setProductoEditar} alEliminar={manejarEliminar} />
        </div>
      </div>
    </section>
  )
}

export default PaginaProductos
