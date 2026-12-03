/**
 * ManejadorErrores.jsx
 * Componente de CLASE (Error Boundary). React solo permite capturar errores
 * de renderizado con componentes de clase, usando los métodos del ciclo de vida
 * getDerivedStateFromError y componentDidCatch.
 * Si un componente hijo falla, se muestra un mensaje amigable en lugar de
 * una pantalla en blanco.
 */
import { Component } from 'react'

class ManejadorErrores extends Component {
  constructor(props) {
    super(props)
    this.state = { hayError: false }
    this.recargar = this.recargar.bind(this)
  }

  // Actualiza el estado para mostrar la interfaz alternativa
  static getDerivedStateFromError() {
    return { hayError: true }
  }

  // Registra el error (en un proyecto real se enviaría a un servicio de monitoreo)
  componentDidCatch(error, informacion) {
    console.error('Error capturado por ManejadorErrores:', error, informacion)
  }

  recargar() {
    this.setState({ hayError: false })
    window.location.assign('/')
  }

  render() {
    if (this.state.hayError) {
      return (
        <div className="tarjeta centrado" role="alert">
          <h2>Ocurrió un error inesperado</h2>
          <p>Intente recargar la aplicación.</p>
          <button className="boton" onClick={this.recargar}>
            Volver al inicio
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default ManejadorErrores
