# Auditoría UX/UI - Aplicación de notas

## Evaluación de la interfaz original

| Heurística | Problema identificado | Solución propuesta |
|---|---|---|
| Visibilidad del estado | No aparece un mensaje de confirmación al agregar una nota. | Mostrar mensajes después de cada acción. |
| Coincidencia con el mundo real | El campo no cuenta con una etiqueta permanente. | Utilizar instrucciones claras y etiquetas visibles. |
| Control y libertad | No se observa una opción para eliminar notas. | Incorporar un botón de eliminación con confirmación. |
| Prevención de errores | No se aprecia una validación visible del campo. | Impedir el registro de notas vacías. |
| Reconocer, no recordar | El placeholder desaparece al escribir. | Incorporar un label permanente. |

## Leyes de usabilidad

- Fitts: utilizar botones de al menos 44px de altura.
- Hick: mantener pocas acciones y organizarlas según su función.
- Miller: separar el registro y la lista de notas en bloques.

## Interfaz original

![Interfaz original](interfaz-antes.png)

## Accesibilidad antes del rediseño

Puntaje de Lighthouse: 87/100.

![Lighthouse antes](lighthouse-antes.png)

## Resultados del rediseño

Se mejoró la interfaz mediante etiquetas visibles, botones accesibles,
validación de campos y mensajes de confirmación. También se incorporó
la opción de cancelar la eliminación de notas.

## Accesibilidad después del rediseño

![Lighthouse después](lighthouse-despues.webp)

## Conclusión

El rediseño permitió mejorar la usabilidad y accesibilidad
de la aplicación de notas, facilitando su manejo.