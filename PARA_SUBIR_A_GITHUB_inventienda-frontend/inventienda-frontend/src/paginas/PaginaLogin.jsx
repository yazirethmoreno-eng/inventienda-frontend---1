/**
 * PaginaLogin.jsx
 * Página de inicio de sesión. Valida los campos, consume el servicio
 * POST /api/auth/login y, si la respuesta es "Autenticación satisfactoria",
 * guarda la sesión y lleva al usuario al panel de inicio.
 */
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import CampoFormulario from '../componentes/CampoFormulario.jsx'
import Alerta from '../componentes/Alerta.jsx'
import { useFormulario } from '../hooks/useFormulario.js'
import { validarLogin } from '../utilidades/validaciones.js'
import { iniciarSesion } from '../servicios/servicioAutenticacion.js'
import { useAutenticacion } from '../contexto/ContextoAutenticacion.jsx'

function PaginaLogin() {
  const { usuario, guardarSesion } = useAutenticacion()
  const navegar = useNavigate()
  const { valores, errores, manejarCambio, esValido } = useFormulario({ usuario: '', contrasena: '' }, validarLogin)
  const [respuesta, setRespuesta] = useState(null)
  const [cargando, setCargando] = useState(false)

  // Si ya hay sesión no tiene sentido mostrar el login
  if (usuario) return <Navigate to="/" replace />

  const manejarEnvio = async (evento) => {
    evento.preventDefault()
    if (!esValido()) return
    setCargando(true)
    const resultado = await iniciarSesion(valores.usuario.trim(), valores.contrasena)
    setCargando(false)
    setRespuesta(resultado)
    if (resultado.exito) {
      guardarSesion(valores.usuario.trim())
      navegar('/')
    }
  }

  return (
    <section className="pagina-centrada">
      <form className="tarjeta formulario" onSubmit={manejarEnvio} noValidate>
        <h1>Iniciar sesión</h1>
        <Alerta tipo={respuesta?.exito ? 'exito' : 'error'} mensaje={respuesta?.mensaje} detalles={respuesta?.errores} />
        <CampoFormulario
          etiqueta="Usuario"
          nombre="usuario"
          valor={valores.usuario}
          alCambiar={manejarCambio}
          error={errores.usuario}
          autoComplete="username"
        />
        <CampoFormulario
          etiqueta="Contraseña"
          nombre="contrasena"
          tipo="password"
          valor={valores.contrasena}
          alCambiar={manejarCambio}
          error={errores.contrasena}
          autoComplete="current-password"
        />
        <button type="submit" className="boton boton-bloque" disabled={cargando}>
          {cargando ? 'Validando...' : 'Ingresar'}
        </button>
        <p className="texto-ayuda">
          ¿No tiene cuenta? <Link to="/registro">Regístrese aquí</Link>
        </p>
      </form>
    </section>
  )
}

export default PaginaLogin
