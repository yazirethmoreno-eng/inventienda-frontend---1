/**
 * PiePagina.jsx
 * Pie de página con los datos del proyecto. Componente presentacional
 * (no tiene estado ni lógica).
 */
// El año se calcula una sola vez al cargar el módulo
const ANIO_ACTUAL = new Date().getFullYear()

function PiePagina() {
  return (
    <footer className="pie">
      InvenTienda © {ANIO_ACTUAL} · Proyecto formativo SENA · Análisis y Desarrollo de Software
    </footer>
  )
}

export default PiePagina
