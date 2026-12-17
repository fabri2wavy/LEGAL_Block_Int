# Revisión de LEGAL Block Int

Revisión local de la compilación de producción del 17 de diciembre de 2026. Se comprobaron los 43 originales de la carpeta institucional frente a sus identificadores y tamaños en Drive. El sitio se ejecutó con Next.js 16.5.3 en Windows.

## Vistas

[Escritorio](escritorio.png) · [Móvil](movil.png) · [Tableta](tableta.png) · [Solicitud de membresía](membresia.png)

Las capturas corresponden a la web en producción local con el envío de correo pendiente de configuración. Los anchos base de las vistas son 1440, 390 y 834 píxeles CSS.

## Resultados

| Control | Resultado |
| --- | --- |
| Compilación de producción, TypeScript estricto, ESLint y Prettier | Correctos |
| Validación, endpoints y entrega con proveedor de prueba | 7 de 7 pruebas superadas |
| Playwright en Chrome de escritorio, Android emulado y WebKit con iPhone emulado | 12 de 12 pruebas superadas |
| axe en la página y en los diálogos abiertos | Sin infracciones detectadas en las reglas ejecutadas |
| npm audit | 0 vulnerabilidades notificadas |
| [Lighthouse 13.9.0, móvil](lighthouse.html) | Rendimiento 95, accesibilidad 100, buenas prácticas 100, SEO 100 |

Lighthouse registró una primera visualización de contenido a los 0,9 segundos y la del elemento de mayor tamaño a los 2,9 segundos. El tiempo total de bloqueo fue de 40 ms. El desplazamiento acumulado del diseño fue 0. Las cifras provienen de una ejecución de laboratorio sobre el servidor local.

Se verificaron las anclas, el retorno al inicio, las políticas pendientes, el foco, el menú móvil, la galería manual y el recorrido con movimiento reducido. Se comprobó que las imágenes cargaran y que sus contenedores tuvieran ancho y alto visibles. La revisión de retículas cubrió de 320 a 1920 píxeles CSS.

Sin credenciales, los formularios impidieron transmitir los datos desde el navegador y los endpoints respondieron con 503 ante peticiones directas válidas. En una prueba independiente con respuestas interceptadas se verificó que ambos formularios mostraran el estado de espera, conservaran los campos ante errores 429 y 502 y los limpiaran solo tras una confirmación positiva. No se enviaron correos reales.

Quedan pendientes la comprobación de recepción en los buzones definitivos, una revisión en dispositivos físicos y la aprobación institucional de los datos indicados en la [guía del proyecto](../README.md#datos-por-confirmar).
