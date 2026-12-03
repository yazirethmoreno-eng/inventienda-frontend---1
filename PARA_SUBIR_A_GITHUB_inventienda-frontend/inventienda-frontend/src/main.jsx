/**
 * main.jsx
 * Punto de entrada de la aplicación React.
 * Monta el componente raíz <App /> dentro del elemento #root de index.html,
 * envuelto en:
 *  - <BrowserRouter>: habilita la navegación entre páginas (React Router).
 *  - <ProveedorAutenticacion>: comparte la sesión del usuario en toda la app.
 *  - <ManejadorErrores>: componente de clase que captura errores inesperados.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ProveedorAutenticacion } from './contexto/ContextoAutenticacion.jsx'
import ManejadorErrores from './componentes/ManejadorErrores.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ManejadorErrores>
      <BrowserRouter>
        <ProveedorAutenticacion>
          <App />
        </ProveedorAutenticacion>
      </BrowserRouter>
    </ManejadorErrores>
  </StrictMode>,
)
