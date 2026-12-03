/**
 * PaginaRegistro.jsx
 * Página de registro de usuarios. Valida el formato del usuario y la
 * contraseña y consume el servicio POST /api/auth/registro.
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import CampoFormulario from '../componentes/CampoFormulario.jsx'
import Alerta from '../componentes/Alerta.jsx'
import { useFormulario } from '../hooks/useFormulario.js'
import { validarRegistro } from '../utilidades/validaciones.js'
import { registrarUsuario } from '../servicios/servicioAutenticacion.js'

const VALORES_INICIALES = { usuario: '', contrasena: '', confirmacion: '' }

function PaginaRegistro() {
  const { valores, errores, manejarCambio, esValido, reiniciar } = useFormulario(VALORES_INICIALES, validarRegistro)
  const [respuesta, setRespuesta] = useState(null)
  const [cargando, setCargando] = useState(false)

  const manejarEnvio = async (evento) => {
    evento.preventDefault()
    if (!esValido()) return
    setCargando(true)
    const resultado = await registrarUsuario(valores.usuario.trim(), valores.contrasena)
    setCargando(false)
    setRespuesta(resultado)
    if (resultado.exito) reiniciar()
  }

  return (
    <section className="pagina-centrada">
      <form className="tarjeta formulario" onSubmit={manejarEnvio} noValidate>
        <h1>Crear cuenta</h1>
        <Alerta tipo={respuesta?.exito ? 'exito' : 'error'} mensaje={respuesta?.mensaje} detalles={respuesta?.errores} />
        <CampoFormulario etiqueta="Usuario" nombre="usuario" valor={valores.usuario} alCambiar={manejarCambio} error={errores.usuario} autoComplete="username" />
        <CampoFormulario
          etiqueta="Contraseña"
          nombre="contrasena"
          tipo="password"
          valor={valores.contrasena}
          alCambiar={manejarCambio}
          error={errores.contrasena}
          autoComplete="new-password"
        />
        <CampoFormulario
          etiqueta="Confirmar contraseña"
          nombre="confirmacion"
          tipo="password"
          valor={valores.confirmacion}
          alCambiar={manejarCambio}
          error={errores.confirmacion}
          autoComplete="new-password"
        />
        <button type="submit" className="boton boton-bloque" disabled={cargando}>
          {cargando ? 'Registrando...' : 'Registrarse'}
        </button>
        <p className="texto-ayuda">
          ¿Ya tiene cuenta? <Link to="/login">Inicie sesión</Link>
        </p>
      </form>
    </section>
  )
}

export default PaginaRegistro
