# EJER_05.2 · Rutas, estilos y primera API — Guía del centro

**Nombre y grupo:** _(escribe aquí tu nombre y grupo)_

## A. Direcciones del navegador (partes 2 y 3)

| URL | Qué se ve | Código HTTP |
| --- | --- | --- |
| `/aulas/3` | Detalle de «Taller de informática» (etiqueta Taller, planta 0, capacidad 20) | 200 |
| `/aulas/99` | Página «Página no encontrada» (`not-found.tsx`) | 404 |
| `/aulas/abc` | Página «Página no encontrada»: `Number("abc")` es `NaN` y ningún aula tiene ese id | 404 |
| `/materiales` | Página «Página no encontrada»: la ruta no existe | 404 |
| `/aulas?tipo=taller` | 1 aula (el taller) y el texto «1 resultado» | 200 |
| `/aulas?tipo=otra` | Las 5 aulas: `esTipo` descarta el valor y no se filtra | 200 |
| `/aulas?tipo=taller&tipo=aula` | Las 5 aulas: con el parámetro repetido llega una lista, no un texto, y `esTipo` la descarta | 200 |

**3.4 · Favoritas y filtro.** Al filtrar por «Taller» y volver a «Todos», los botones vuelven a salir sin marcar. Al filtrar por «Aula», el taller deja de mostrarse y, al volver, también está sin marcar. El estado de `BotonFavorita` vive en el navegador, dentro de cada componente; cuando el componente deja de mostrarse (porque el filtro lo quita de la lista) se destruye y su estado desaparece.

## B. Peticiones con curl (parte 5)

| Orden | Código | Cuerpo de la respuesta |
| --- | --- | --- |
| `/api/aulas` | 200 | Lista JSON con las 5 aulas |
| `/api/aulas?tipo=taller` | 200 | `[{"id":3,"nombre":"Taller de informática","planta":0,"capacidad":20,"tipo":"taller"}]` |
| `/api/aulas?tipo=otra` | 400 | `{"error":"Tipo no válido: otra"}` |
| `/api/aulas/2` | 200 | `{"id":2,"nombre":"Aula 204","planta":2,"capacidad":24,"tipo":"aula"}` |
| `/api/aulas/99` | 404 | `{"error":"No existe el aula 99"}` |

## C. Predicción de ○ / ƒ (parte 6)

| Ruta | Predicción | Real | Motivo |
| --- | --- | --- | --- |
| `/` | ○ | ○ | Contenido fijo, sin `searchParams`, cookies ni cabeceras. |
| `/sobre` | ○ | ○ | Contenido fijo. |
| `/aulas` | ƒ | ƒ | Lee `searchParams`, que solo se conocen en cada petición. |
| `/aulas/[id]` | ƒ | ƒ | Segmento `[id]` sin `generateStaticParams`. |
| `/api/aulas` | ƒ | ƒ | Lee la URL de la petición (`?tipo=`). |
| `/api/aulas/[id]` | ƒ | ƒ | Segmento `[id]` sin `generateStaticParams` y lee `params`. |

`npm run build`, `npx tsc --noEmit` y `npx eslint` terminan sin errores.

## D. Lighthouse, accesibilidad (parte 4)

| Página | Puntuación inicial | Qué corregiste | Puntuación final |
| --- | --- | --- | --- |
| `/aulas` | _(medir con `npm run build` + `npm run start`)_ | | |
| `/aulas/3` | _(medir con `npm run build` + `npm run start`)_ | | |

## E. Preguntas

1. **¿Por qué el filtro va en la URL y no en un `useState`?** (1) La página se puede compartir o guardar en favoritos y abre el mismo filtro. (2) Los botones Atrás/Adelante del navegador recuperan el filtro anterior. Además, la página de servidor puede leer la URL y filtrar antes de enviar el HTML, y el filtro sobrevive a recargar la página.
2. **`"use client"`.** `FiltroTipo` usa un hook (`useRouter`) y un manejador de eventos (`onChange`), que solo funcionan en el navegador. `PaginaAulas` solo lee `searchParams` y genera HTML, así que no lo necesita. Sí: sigue siendo de servidor aunque contenga a `FiltroTipo`; la frontera cliente se marca en el archivo que lo necesita y el padre no cambia.
3. **Experimento 4.3.** Si la clase de color se monta con una plantilla (por ejemplo `` `bg-${color}-100` ``), Tailwind no la encuentra escrita entera en el código y no genera ese CSS, así que las etiquetas salen sin color. Un `Record<TipoAula, string>` con las clases completas (`"bg-blue-100 text-blue-900"`) las deja como texto literal, que Tailwind sí detecta, y además TypeScript obliga a que haya una entrada por cada tipo.
4. **Si añado `"sala"` a `TIPOS`.** `TipoAula` incluye entonces `"sala"`, y el compilador da error en `ETIQUETAS_TIPO` y en el `Record` de `EtiquetaTipo` porque falta la propiedad `sala` en el objeto: hay que añadir su texto y sus clases.
5. **`esTipo` frente a `tipo as TipoAula`.** `as` solo le dice a TypeScript «confía en mí» y no comprueba nada: un `"otra"` pasaría como válido y fallaría después. `esTipo` comprueba el valor en ejecución y, si da `true`, TypeScript lo trata como `TipoAula`.
6. **`<Link>` frente a `<a>`.** Con `Link` la navegación se hace en el cliente: no se pide un nuevo documento HTML, solo lo necesario, y la página no se recarga entera (se conserva el estado y es más rápido). Con `<a>` el navegador recarga la página completa y aparece un documento nuevo en la pestaña Red.
7. **¿Por qué no `fetch("/api/aulas")`?** `PaginaAulas` se ejecuta en el servidor y los datos están en `lib/datos.ts`, así que puede llamar a `obtenerAulas()` directamente. Hacer `fetch` a la propia API sería una petición HTTP al mismo servidor sin ninguna ventaja: más lenta, más código y un posible punto de fallo extra.
8. **Enlace «Saltar al contenido».** Permite saltar la cabecera y la navegación y llegar directamente al `<main>`. Beneficia a quien navega con teclado (se ahorra pulsar `Tab` por todos los enlaces en cada página) y a usuarios de lector de pantalla.
9. **404 de verdad.** El código de estado es información para navegadores, buscadores y herramientas: con un 200, un buscador indexaría como válida una página que no existe y un cliente automático creería que todo ha ido bien. `notFound()` hace que la respuesta lleve el estado 404 (y `noindex`), además de mostrar el texto.
