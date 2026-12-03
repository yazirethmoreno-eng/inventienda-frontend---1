/**
 * servicioAutenticacion.js
 * Funciones que consumen el servicio web (API REST) de autenticación
 * desarrollado en la evidencia GA7-220501096-AA5-EV01:
 *   POST /api/auth/registro
 *   POST /api/auth/login
 * Cada función devuelve un objeto { exito, mensaje, errores }.
 */

// URL base del servicio. Vite redirige /api al puerto 3000 (ver vite.config.js).
const URL_BASE = import.meta.env.VITE_URL_API ?? '/api/auth'

/**
 * Envía una petición POST con cuerpo JSON y normaliza la respuesta.
 * @param {string} ruta - Ruta del endpoint (ej. "/login").
 * @param {object} datos - Datos a enviar en el cuerpo.
 * @returns {Promise<{exito: boolean, mensaje: string, errores: string[]}>}
 */
async function enviarPeticion(ruta, datos) {
  try {
    const respuesta = await fetch(`${URL_BASE}${ruta}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    })
    const cuerpo = await respuesta.json()
    return {
      exito: respuesta.ok && cuerpo.exito === true,
      mensaje: cuerpo.mensaje ?? 'Respuesta sin mensaje',
      errores: cuerpo.errores ?? [],
    }
  } catch {
    // Error de red: el servicio web no está encendido o no responde
    return {
      exito: false,
      mensaje: 'No fue posible conectar con el servicio web. Verifique que esté en ejecución.',
      errores: [],
    }
  }
}

/** Registra un nuevo usuario. */
export function registrarUsuario(usuario, contrasena) {
  return enviarPeticion('/registro', { usuario, contrasena })
}

/** Inicia sesión con usuario y contraseña. */
export function iniciarSesion(usuario, contrasena) {
  return enviarPeticion('/login', { usuario, contrasena })
}
