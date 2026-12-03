/**
 * Pruebas del módulo de productos: listar, agregar, validar, editar,
 * buscar y eliminar. Se inicia con una sesión activa.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderizarApp } from './utilidades.jsx'

beforeEach(() => {
  sessionStorage.setItem('inventienda_usuario', 'aprendiz.sena')
})

describe('Panel de inicio', () => {
  it('muestra los indicadores y los productos con stock bajo', () => {
    renderizarApp('/')
    expect(screen.getByText('Productos registrados').nextSibling).toHaveTextContent('3')
    expect(screen.getByText('Panela: quedan 3 unidades')).toBeInTheDocument()
  })
})

describe('Gestión de productos', () => {
  it('lista los productos iniciales', () => {
    renderizarApp('/productos')
    expect(screen.getAllByRole('row')).toHaveLength(4) // encabezado + 3 productos
  })

  it('no agrega un producto con datos inválidos', async () => {
    renderizarApp('/productos')
    await userEvent.click(screen.getByRole('button', { name: 'Agregar producto' }))
    expect(screen.getByText('El nombre es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('Seleccione una categoría')).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(4)
  })

  it('agrega un producto nuevo y lo guarda en el almacenamiento', async () => {
    renderizarApp('/productos')
    await userEvent.type(screen.getByLabelText('Nombre'), 'Leche 1 L')
    await userEvent.selectOptions(screen.getByLabelText('Categoría'), 'Lácteos')
    await userEvent.type(screen.getByLabelText('Precio (COP)'), '4200')
    await userEvent.type(screen.getByLabelText('Cantidad'), '20')
    await userEvent.click(screen.getByRole('button', { name: 'Agregar producto' }))

    expect(screen.getByRole('cell', { name: 'Leche 1 L' })).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('inventienda_productos'))).toHaveLength(4)
  })

  it('edita un producto existente', async () => {
    renderizarApp('/productos')
    const fila = screen.getByRole('cell', { name: 'Panela' }).closest('tr')
    await userEvent.click(within(fila).getByRole('button', { name: 'Editar' }))
    const cantidad = screen.getByLabelText('Cantidad')
    await userEvent.clear(cantidad)
    await userEvent.type(cantidad, '30')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    const filaEditada = screen.getByRole('cell', { name: 'Panela' }).closest('tr')
    expect(within(filaEditada).getByRole('cell', { name: '30' })).toBeInTheDocument()
  })

  it('filtra productos con el buscador', async () => {
    renderizarApp('/productos')
    await userEvent.type(screen.getByLabelText('Buscar productos'), 'aceite')
    expect(screen.getAllByRole('row')).toHaveLength(2)
  })

  it('elimina un producto', async () => {
    renderizarApp('/productos')
    const fila = screen.getByRole('cell', { name: 'Arroz 500 g' }).closest('tr')
    await userEvent.click(within(fila).getByRole('button', { name: 'Eliminar' }))
    expect(screen.queryByRole('cell', { name: 'Arroz 500 g' })).not.toBeInTheDocument()
  })

  it('cierra la sesión y vuelve al login', async () => {
    renderizarApp('/productos')
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
    expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
  })
})
