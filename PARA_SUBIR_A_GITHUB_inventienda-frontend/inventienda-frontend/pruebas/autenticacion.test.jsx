/**
 * Pruebas de los componentes de autenticación (login, registro y ruta protegida).
 * El servicio web se simula con vi.spyOn(globalThis, 'fetch').
 */
import { describe, it, expect, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderizarApp, simularRespuesta } from './utilidades.jsx'

describe('Ruta protegida', () => {
  it('redirige al login si no hay sesión', () => {
    renderizarApp('/productos')
    expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
  })
})

describe('Página de inicio de sesión', () => {
  it('muestra errores si los campos están vacíos y no llama al servicio', async () => {
    const espia = vi.spyOn(globalThis, 'fetch')
    renderizarApp('/login')
    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))
    expect(screen.getByText('El usuario es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('La contraseña es obligatoria')).toBeInTheDocument()
    expect(espia).not.toHaveBeenCalled()
  })

  it('ingresa al panel cuando el servicio responde "Autenticación satisfactoria"', async () => {
    const espia = vi
      .spyOn(globalThis, 'fetch')
      .mockReturnValue(simularRespuesta(200, { exito: true, mensaje: 'Autenticación satisfactoria' }))
    renderizarApp('/login')
    await userEvent.type(screen.getByLabelText('Usuario'), 'aprendiz.sena')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))

    expect(await screen.findByText('Bienvenido(a), aprendiz.sena')).toBeInTheDocument()
    expect(espia).toHaveBeenCalledWith('/api/auth/login', expect.objectContaining({ method: 'POST' }))
  })

  it('muestra "Error en la autenticación" con datos incorrectos', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(simularRespuesta(401, { exito: false, mensaje: 'Error en la autenticación' }))
    renderizarApp('/login')
    await userEvent.type(screen.getByLabelText('Usuario'), 'aprendiz.sena')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'otraClave1')
    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Error en la autenticación')
  })

  it('informa cuando el servicio web no está disponible', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))
    renderizarApp('/login')
    await userEvent.type(screen.getByLabelText('Usuario'), 'aprendiz.sena')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('No fue posible conectar con el servicio web')
  })
})

describe('Página de registro', () => {
  it('valida el formato del usuario, la contraseña y la confirmación', async () => {
    renderizarApp('/registro')
    await userEvent.type(screen.getByLabelText('Usuario'), 'ab')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'corta')
    await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'distinta')
    await userEvent.click(screen.getByRole('button', { name: 'Registrarse' }))
    expect(screen.getByText(/Entre 4 y 20 caracteres/)).toBeInTheDocument()
    expect(screen.getByText(/Mínimo 8 caracteres/)).toBeInTheDocument()
    expect(screen.getByText('Las contraseñas no coinciden')).toBeInTheDocument()
  })

  it('muestra el mensaje del servicio al registrar correctamente', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(simularRespuesta(201, { exito: true, mensaje: 'Usuario registrado correctamente' }))
    renderizarApp('/registro')
    await userEvent.type(screen.getByLabelText('Usuario'), 'nuevo.usuario')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Registrarse' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Usuario registrado correctamente')
  })

  it('muestra el error 409 cuando el usuario ya existe', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(simularRespuesta(409, { exito: false, mensaje: 'El usuario ya se encuentra registrado' }))
    renderizarApp('/registro')
    await userEvent.type(screen.getByLabelText('Usuario'), 'aprendiz.sena')
    await userEvent.type(screen.getByLabelText('Contraseña'), 'Clave1234')
    await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'Clave1234')
    await userEvent.click(screen.getByRole('button', { name: 'Registrarse' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('El usuario ya se encuentra registrado')
  })
})
