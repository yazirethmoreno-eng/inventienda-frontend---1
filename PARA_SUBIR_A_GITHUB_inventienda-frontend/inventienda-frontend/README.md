# InvenTienda – Front-end (React)

**Evidencia GA7-220501096-AA4-EV03** – Componente front-end del proyecto formativo y proyectos de clase.
**Aprendiz:** YAZIRETH_LLERENA · **Ficha:** 3336196 · **Instructora:** Bibiana Arias
Programa: Análisis y Desarrollo de Software (228118).

InvenTienda es una aplicación web para que una tienda de barrio controle su inventario.
Este repositorio contiene el **módulo front-end** construido con **React-JS**. Incluye:

1. **Registro e inicio de sesión** de usuarios, consumiendo el servicio web (API REST) de la evidencia GA7-220501096-AA5-EV01.
2. **Panel de inicio** con indicadores del inventario (productos, unidades, valor y productos con stock bajo).
3. **Gestión de productos**: crear, listar, buscar, editar y eliminar.

## Tecnologías

| Herramienta | Uso |
|---|---|
| React 19 | Librería para construir la interfaz con componentes |
| Vite | Servidor de desarrollo y construcción del proyecto |
| React Router | Navegación entre páginas y rutas protegidas |
| Vitest + Testing Library | Pruebas automáticas de los componentes |
| Oxlint | Revisión de estándares de codificación |
| Git / GitHub | Control de versiones |

## Estructura del proyecto

```
inventienda-frontend/
├── index.html                    # Página HTML base
├── vite.config.js                # Configuración de Vite, proxy a la API y pruebas
├── src/
│   ├── main.jsx                  # Punto de entrada
│   ├── App.jsx                   # Rutas y estructura general
│   ├── index.css                 # Estilos globales
│   ├── componentes/              # Componentes reutilizables
│   │   ├── Encabezado.jsx        # Barra de navegación
│   │   ├── PiePagina.jsx         # Pie de página
│   │   ├── RutaProtegida.jsx     # Restringe páginas a usuarios con sesión
│   │   ├── CampoFormulario.jsx   # Campo con etiqueta y mensaje de error
│   │   ├── Alerta.jsx            # Mensajes de éxito o error
│   │   ├── TarjetaResumen.jsx    # Indicador del panel
│   │   ├── FormularioProducto.jsx# Crear / editar productos
│   │   ├── TablaProductos.jsx    # Listado de productos
│   │   └── ManejadorErrores.jsx  # Componente de clase (Error Boundary)
│   ├── paginas/                  # Una página por ruta
│   │   ├── PaginaLogin.jsx
│   │   ├── PaginaRegistro.jsx
│   │   ├── PaginaInicio.jsx
│   │   ├── PaginaProductos.jsx
│   │   └── PaginaNoEncontrada.jsx
│   ├── contexto/ContextoAutenticacion.jsx  # Sesión compartida (Context API)
│   ├── hooks/useFormulario.js    # Hook personalizado para formularios
│   ├── servicios/                # Comunicación con la API y almacenamiento
│   └── utilidades/               # Validaciones y constantes
├── pruebas/                      # Pruebas automáticas (18 casos)
├── docs/capturas/                # Capturas de pantalla de la aplicación
└── ENLACE_REPOSITORIO.txt        # Enlace al repositorio en GitHub
```

## Instalación y ejecución

Requisitos: Node.js 18 o superior.

```bash
npm install      # instala las dependencias
npm run dev      # inicia el front-end en http://localhost:5173
npm test         # ejecuta las pruebas automáticas
npm run lint     # revisa el estándar de codificación
npm run build    # genera la versión de producción en /dist
```

Para que el registro y el login funcionen, el **servicio web de autenticación** (evidencia AA5-EV01)
debe estar en ejecución en `http://localhost:3000` (`npm start` en ese proyecto).
Vite redirige automáticamente las peticiones `/api` a ese puerto (ver `vite.config.js`).

Los productos se guardan por ahora en el `localStorage` del navegador (archivo `src/servicios/servicioProductos.js`).
Cuando la API de productos esté lista solo se debe cambiar ese archivo.

## Estándares de codificación aplicados

- Nombres en español y descriptivos. Componentes en **PascalCase** (`TablaProductos`), funciones y variables en **camelCase** (`manejarEnvio`), constantes en **MAYÚSCULAS** (`STOCK_MINIMO`).
- Un componente por archivo, con extensión `.jsx`; la lógica sin JSX en archivos `.js`.
- Componentes funcionales con Hooks; un componente de clase solo donde React lo exige (Error Boundary).
- Cada archivo inicia con un comentario que explica su propósito.
- Formato uniforme: 2 espacios, comillas simples, sin punto y coma.
- Revisión automática con `npm run lint` y pruebas con `npm test`.

## Capturas

| Registro con validaciones | Login con error | Panel de inicio | Gestión de productos |
|---|---|---|---|
| ![](docs/capturas/01_registro_validaciones.png) | ![](docs/capturas/03_login_error.png) | ![](docs/capturas/04_panel_inicio.png) | ![](docs/capturas/05_productos_agregado.png) |

## Control de versiones

El proyecto se creó con **Git** desde el inicio (ver historial con `git log`) y se sube a **GitHub**.
El enlace del repositorio está en `ENLACE_REPOSITORIO.txt`.
