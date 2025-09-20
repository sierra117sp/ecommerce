# Ecommerce (Proyecto)

Pequeño proyecto web estático que sirve como plantilla o demo para una tienda electrónica simple.

## Contenido del repositorio

- `index.html` - Página principal del sitio.
- `function.js` - JavaScript con funcionalidades del front-end.
- `main.scss`, `_base.scss`, `_layout.scss`, `_component.scss` - Archivos SCSS fuente.
- `main.css` - CSS compilado a partir de `main.scss`.
- `main.css.map` - Source map del CSS compilado.

## Requisitos

- Node.js y npm (opcionales, necesarios sólo si quieres compilar SCSS localmente con npm-scripts).
- Sass (Dart Sass) si deseas compilar manualmente.

## Instrucciones rápidas

Abrir el proyecto en el navegador:

1. Abre `index.html` en tu navegador (doble clic o "abrir con...").

Compilar SCSS a CSS (opcional):

Si tienes `sass` instalado globalmente (Dart Sass):

```bash
# desde la raíz del proyecto
sass main.scss main.css --no-source-map
```

Con npm (si quieres añadir scripts):

```bash
npm init -y
npm install --save-dev sass
npx sass main.scss main.css --no-source-map
```

(Recomiendo usar `--no-source-map` si no quieres generar `main.css.map`.)

## Estructura sugerida

- `scss/` (opcional) - mover los archivos parciales `_*.scss` y `main.scss` dentro.
- `css/` - colocar `main.css` compilado aquí.

## Notas

- Este repositorio es un sitio estático simple; si necesitas integración con un backend o gestor de paquetes, puedo ayudarte a añadir un `package.json`, scripts y configurar una tarea de compilación.

## Licencia

Añade una licencia según prefieras (MIT, Apache-2.0, etc.).
