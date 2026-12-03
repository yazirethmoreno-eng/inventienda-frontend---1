/**
 * validaciones.js
 * Reglas de validación del lado del cliente. Son las mismas que aplica
 * el servicio web, así el usuario recibe retroalimentación inmediata.
 * Cada función recibe los valores y devuelve un objeto de errores
 * { campo: 'mensaje' }. Si el objeto está vacío, los datos son válidos.
 */

const PATRON_USUARIO = /^[a-zA-Z0-9._]{4,20}$/
const PATRON_CONTRASENA = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/

/** Valida los datos de inicio de sesión (solo obligatorios). */
export function validarLogin({ usuario, contrasena }) {
  const errores = {}
  if (!usuario.trim()) errores.usuario = 'El usuario es obligatorio'
  if (!contrasena) errores.contrasena = 'La contraseña es obligatoria'
  return errores
}

/** Valida los datos de registro (formato completo). */
export function validarRegistro({ usuario, contrasena, confirmacion }) {
  const errores = {}
  if (!PATRON_USUARIO.test(usuario.trim())) {
    errores.usuario = 'Entre 4 y 20 caracteres: letras, números, punto o guion bajo'
  }
  if (!PATRON_CONTRASENA.test(contrasena)) {
    errores.contrasena = 'Mínimo 8 caracteres, con al menos una letra y un número'
  }
  if (contrasena !== confirmacion) {
    errores.confirmacion = 'Las contraseñas no coinciden'
  }
  return errores
}

/** Valida los datos de un producto del inventario. */
export function validarProducto({ nombre, categoria, precio, cantidad }) {
  const errores = {}
  if (!nombre.trim()) errores.nombre = 'El nombre es obligatorio'
  if (!categoria) errores.categoria = 'Seleccione una categoría'
  if (precio === '' || Number(precio) <= 0) errores.precio = 'El precio debe ser mayor a 0'
  if (cantidad === '' || !Number.isInteger(Number(cantidad)) || Number(cantidad) < 0) {
    errores.cantidad = 'La cantidad debe ser un número entero mayor o igual a 0'
  }
  return errores
}

/** Da formato de moneda colombiana a un número. */
export function formatearPrecio(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
}
