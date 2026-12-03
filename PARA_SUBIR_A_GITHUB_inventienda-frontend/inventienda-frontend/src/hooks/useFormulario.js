/**
 * useFormulario.js
 * Hook personalizado que centraliza el manejo de formularios:
 *  - guarda los valores de los campos (useState),
 *  - actualiza el valor con el evento onChange,
 *  - ejecuta la validación recibida y guarda los errores,
 *  - permite reiniciar el formulario.
 */
import { useState } from 'react'

export function useFormulario(valoresIniciales, validar) {
  const [valores, setValores] = useState(valoresIniciales)
  const [errores, setErrores] = useState({})

  // Manejador del evento onChange de cualquier campo
  const manejarCambio = (evento) => {
    const { name, value } = evento.target
    setValores((anteriores) => ({ ...anteriores, [name]: value }))
  }

  // Ejecuta la validación y devuelve true si no hay errores
  const esValido = () => {
    const nuevosErrores = validar(valores)
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const reiniciar = (nuevosValores = valoresIniciales) => {
    setValores(nuevosValores)
    setErrores({})
  }

  return { valores, errores, manejarCambio, esValido, reiniciar }
}
