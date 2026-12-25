# Sitio web de ConfIA Colombia

Página estática para empresarios. Presenta a ConfIA Colombia y el eslogan **Con IA, confIA**.

## Cómo abrirla

No requiere instalación ni paso de preparación.

1. Abre `index.html` en el navegador, o
2. Sirve esta carpeta con cualquier servidor de archivos estáticos.

Ejemplo local: sirve esta carpeta con cualquier servidor de archivos estáticos y abre la dirección que indique ese servidor.

## Archivos

- `index.html`: contenido y estructura
- `styles.css`: diseño adaptable a escritorio y móvil
- `script.js`: menú, vista de conversación y formulario de demostración
- `fonts/`: tipografías locales para que la página se vea igual sin depender de un servicio externo

## Formulario de demostración

El formulario valida los datos en el navegador y muestra una confirmación con el resumen de la solicitud. Mientras el sitio sea solo estático, ese resumen queda disponible en la misma página para copiarlo.

Para conectar un canal real de recepción, edita `script.js` y asigna un correo en `CONTACTO.correoRecepcion`. No publiques un teléfono inventado.

## Publicación

Copia el contenido de esta carpeta a cualquier hospedaje de sitios estáticos. El punto de entrada es `index.html`.
