/**
 * ContextoAutenticacion.jsx
 * Contexto de React que guarda el usuario que inició sesión y lo comparte
 * con todos los componentes sin pasarlo por props (evita "prop drilling").
 * La sesión se conserva en sessionStorage mientras la pestaña esté abierta.
 */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const CLAVE_SESION = 'inventienda_usuario'

const ContextoAutenticacion = createContext(null)

export function ProveedorAutenticacion({ children }) {
  // Se lee la sesión guardada solo una vez, al montar el componente
  const [usuario, setUsuario] = useState(() => sessionStorage.getItem(CLAVE_SESION))

  const guardarSesion = (nombreUsuario) => {
    sessionStorage.setItem(CLAVE_SESION, nombreUsuario)
    setUsuario(nombreUsuario)
  }

  const cerrarSesion = () => {
    sessionStorage.removeItem(CLAVE_SESION)
    setUsuario(null)
  }

  return (
    <ContextoAutenticacion.Provider value={{ usuario, guardarSesion, cerrarSesion }}>
      {children}
    </ContextoAutenticacion.Provider>
  )
}

/** Hook para usar el contexto de autenticación en cualquier componente. */
export function useAutenticacion() {
  const contexto = useContext(ContextoAutenticacion)
  if (!contexto) {
    throw new Error('useAutenticacion debe usarse dentro de <ProveedorAutenticacion>')
  }
  return contexto
}
