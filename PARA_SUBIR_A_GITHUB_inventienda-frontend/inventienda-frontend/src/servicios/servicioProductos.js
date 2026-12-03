/**
 * servicioProductos.js
 * Maneja el almacenamiento de los productos del inventario.
 * Mientras se construye la API de productos (actividad AA5), los datos
 * se guardan en el localStorage del navegador. Al tener la API lista solo
 * se cambia este archivo; los componentes no se modifican.
 */

const CLAVE_ALMACEN = 'inventienda_productos'

// Productos de ejemplo que se cargan la primera vez
const PRODUCTOS_INICIALES = [
  { id: 1, nombre: 'Arroz 500 g', categoria: 'Granos', precio: 2800, cantidad: 40 },
  { id: 2, nombre: 'Aceite 1 L', categoria: 'Aceites', precio: 9500, cantidad: 12 },
  { id: 3, nombre: 'Panela', categoria: 'Endulzantes', precio: 3200, cantidad: 3 },
]

/** Devuelve la lista de productos guardada (o la inicial). */
export function obtenerProductos() {
  const guardado = localStorage.getItem(CLAVE_ALMACEN)
  if (!guardado) {
    guardarProductos(PRODUCTOS_INICIALES)
    return [...PRODUCTOS_INICIALES]
  }
  try {
    return JSON.parse(guardado)
  } catch {
    return [...PRODUCTOS_INICIALES]
  }
}

/** Guarda la lista completa de productos. */
export function guardarProductos(productos) {
  localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(productos))
}

/** Genera un identificador nuevo (mayor id + 1). */
export function generarId(productos) {
  return productos.reduce((maximo, p) => Math.max(maximo, p.id), 0) + 1
}
