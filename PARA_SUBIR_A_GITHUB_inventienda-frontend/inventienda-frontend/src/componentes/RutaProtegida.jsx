/**
 * RutaProtegida.jsx
 * Envuelve las páginas que requieren sesión. Si no hay usuario autenticado
 * redirige a /login; en caso contrario muestra el contenido (children).
 */
import { Navigate } from 'react-router-dom'
import { useAutenticacion } from '../contexto/ContextoAutenticacion.jsx'

function RutaProtegida({ children }) {
  const { usuario } = useAutenticacion()
  if (!usuario) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default RutaProtegida
