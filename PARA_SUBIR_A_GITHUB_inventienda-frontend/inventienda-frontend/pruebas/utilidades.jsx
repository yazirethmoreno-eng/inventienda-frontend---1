// Ayudante para renderizar un componente con el enrutador y el contexto de sesión.
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ProveedorAutenticacion } from '../src/contexto/ContextoAutenticacion.jsx'
import App from '../src/App.jsx'

export function renderizarApp(rutaInicial = '/') {
  return render(
    <MemoryRouter initialEntries={[rutaInicial]}>
      <ProveedorAutenticacion>
        <App />
      </ProveedorAutenticacion>
    </MemoryRouter>,
  )
}

// Simula la respuesta del servicio web (fetch)
export function simularRespuesta(estado, cuerpo) {
  return Promise.resolve({ ok: estado >= 200 && estado < 300, status: estado, json: () => Promise.resolve(cuerpo) })
}
