/**
 * App.jsx
 * Componente raíz. Define la estructura general de la página
 * (encabezado, contenido y pie) y las rutas de la aplicación:
 *
 *  /            -> Inicio (panel de resumen)       [protegida]
 *  /productos   -> Gestión de productos            [protegida]
 *  /login       -> Inicio de sesión
 *  /registro    -> Registro de usuarios
 *  *            -> Página no encontrada
 */
import { Routes, Route } from 'react-router-dom'
import Encabezado from './componentes/Encabezado.jsx'
import PiePagina from './componentes/PiePagina.jsx'
import RutaProtegida from './componentes/RutaProtegida.jsx'
import PaginaLogin from './paginas/PaginaLogin.jsx'
import PaginaRegistro from './paginas/PaginaRegistro.jsx'
import PaginaInicio from './paginas/PaginaInicio.jsx'
import PaginaProductos from './paginas/PaginaProductos.jsx'
import PaginaNoEncontrada from './paginas/PaginaNoEncontrada.jsx'

function App() {
  return (
    <div className="contenedor-app">
      <Encabezado />
      <main className="contenido">
        <Routes>
          <Route
            path="/"
            element={
              <RutaProtegida>
                <PaginaInicio />
              </RutaProtegida>
            }
          />
          <Route
            path="/productos"
            element={
              <RutaProtegida>
                <PaginaProductos />
              </RutaProtegida>
            }
          />
          <Route path="/login" element={<PaginaLogin />} />
          <Route path="/registro" element={<PaginaRegistro />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>
      <PiePagina />
    </div>
  )
}

export default App
