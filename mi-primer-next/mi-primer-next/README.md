# EJER_05.1 · Iniciación a Next.js — Guía del centro

**Nombre y grupo:** _(escribe aquí tu nombre y grupo)_

## Tabla 1 · El proyecto por dentro (parte 1)

| Elemento | Para qué sirve |
| --- | --- |
| `app/` | Carpeta principal del App Router: contiene las páginas, el layout y los componentes. Cada subcarpeta con un `page.tsx` es una ruta. |
| `app/page.tsx` | Página de la dirección `/` (la página de inicio). |
| `app/layout.tsx` | Layout raíz: envuelve a todas las páginas (cabecera, pie, `<html>` y `<body>`) y recibe cada página en `children`. También define los metadatos (título de la pestaña). |
| `app/globals.css` | Estilos globales de la aplicación; aquí se importa Tailwind CSS con `@import "tailwindcss";`. |
| `public/` | Archivos estáticos (imágenes, iconos, etc.) que se sirven tal cual desde la raíz de la web. |
| `package.json` | Describe el proyecto: nombre, scripts (`dev`, `build`, `start`, `lint`) y dependencias. |
| `next.config.ts` | Archivo de configuración de Next.js. |
| `node_modules/` | Carpeta donde npm instala las dependencias del proyecto. Es muy pesada y se puede regenerar con `npm i`, por eso no se entrega. |

## Tabla 2 · Carpetas y rutas (parte 2)

| Archivo | Dirección o «no es ruta» | Explicación |
| --- | --- | --- |
| `app/page.tsx` | `/` | Es el `page.tsx` de la carpeta raíz `app/`, así que crea la dirección `/`. |
| `app/sobre/page.tsx` | `/sobre` | La carpeta `sobre` da el nombre de la dirección y el `page.tsx` la hace accesible. |
| `app/aulas/page.tsx` | `/aulas` | La carpeta `aulas` da el nombre de la dirección y el `page.tsx` la hace accesible. |
| `app/materiales/lista.tsx` | no es ruta | Solo los archivos llamados `page.tsx` crean una ruta. Con `lista.tsx`, tanto `/materiales` como `/materiales/lista` dan 404. |
| `app/aulas/horario/page.tsx` (imagina que lo creas) | `/aulas/horario` | La carpeta anidada `horario` dentro de `aulas` añade un segmento a la dirección, y tiene `page.tsx`. |

## Pregunta 1 (parte 3)

Pondría el aviso en `app/layout.tsx`, porque el layout raíz envuelve a todas las páginas de la aplicación: lo que se escribe ahí aparece en todas las rutas sin repetirlo en cada `page.tsx`, y se mantiene al navegar entre páginas.

## Pregunta 2 (parte 4)

**Primera frase del error:** «You're importing a module that depends on `useState` into a React Server Component module.»

**Qué me dice Next.js:** que `BotonFavorita` usa el hook `useState`, que solo funciona en componentes de cliente, pero como el archivo no lleva `"use client"` Next.js lo trata como componente de servidor (el comportamiento por defecto) y ahí no se pueden usar hooks de estado. Para arreglarlo hay que marcar el archivo (o su padre) con la directiva `"use client"`.

## Pregunta 3 (parte 4)

Que `TarjetaAula` se ha ejecutado en el servidor: Next.js la ha renderizado allí y ha enviado al navegador el HTML ya generado, con el texto «Taller de informática» incluido. Por eso aparece en el código fuente (Ctrl + U). No hace falta ejecutar su JavaScript en el navegador para mostrar ese contenido.

## Pregunta 4 (parte 4)

Porque `"use client"` solo hace falta en los archivos que usan estado, eventos o APIs del navegador, y `TarjetaAula` no usa nada de eso: solo recibe props y devuelve HTML. Un componente de servidor puede importar y contener componentes de cliente; la frontera servidor/cliente se marca en el archivo que lo necesita (`BotonFavorita`), y el resto sigue siendo de servidor.

## Tabla 3 · Resultado de `npm run build` (parte 5)

| Ruta | ○ o ƒ |
| --- | --- |
| `/` | ○ |
| `/aulas` | ○ |
| `/sobre` | ○ |

## Tabla 4 · ¿Servidor o cliente? (parte 5)

| Elemento | Servidor o cliente | Justificación |
| --- | --- | --- |
| `app/layout.tsx` | servidor | Solo define la estructura común (cabecera, pie) y los metadatos, sin estado ni eventos. |
| `TarjetaAula` | servidor | Solo recibe props y muestra HTML; no tiene estado ni eventos. |
| `BotonFavorita` | cliente | Usa `useState` y el evento `onClick`, que necesitan ejecutarse en el navegador. |
| Un pie de página con texto fijo | servidor | Es contenido estático sin interacción, no necesita JavaScript en el navegador. |
| Una lista de aulas leída de un array | servidor | Solo recorre datos y genera HTML; no hay estado ni eventos. |
| Un campo de búsqueda que filtra mientras escribes (`onChange`) | cliente | Necesita un evento (`onChange`) y estado para guardar lo escrito y refiltrar. |
| Un menú que se abre y se cierra al pulsar un botón | cliente | Necesita un evento `onClick` y estado (abierto/cerrado) que cambian en el navegador. |
