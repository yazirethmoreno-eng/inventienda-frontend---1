// Configuración común de las pruebas: agrega los "matchers" de jest-dom
// (toBeInTheDocument, toHaveTextContent, etc.) y limpia el almacenamiento.
import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
  localStorage.clear()
  sessionStorage.clear()
  vi.restoreAllMocks()
})
