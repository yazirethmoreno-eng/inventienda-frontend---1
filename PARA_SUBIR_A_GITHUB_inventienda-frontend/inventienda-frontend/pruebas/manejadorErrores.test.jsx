/** Prueba del componente de clase ManejadorErrores (Error Boundary). */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import ManejadorErrores from '../src/componentes/ManejadorErrores.jsx'

function ComponenteConFallo() {
  throw new Error('Fallo de prueba')
}

describe('ManejadorErrores', () => {
  it('muestra un mensaje amigable cuando un hijo falla', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <ManejadorErrores>
        <ComponenteConFallo />
      </ManejadorErrores>,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Ocurrió un error inesperado')
  })

  it('muestra los hijos cuando no hay errores', () => {
    render(
      <ManejadorErrores>
        <p>Contenido normal</p>
      </ManejadorErrores>,
    )
    expect(screen.getByText('Contenido normal')).toBeInTheDocument()
  })
})
