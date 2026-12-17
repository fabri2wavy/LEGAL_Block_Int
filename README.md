# LEGAL Block Int

Sitio institucional en español para la Asociación Internacional de Abogados Blockchain, Finanzas Descentralizadas y Compliance. Incluye las trece secciones de la página principal, tres rutas legales y dos formularios con procesamiento en el servidor.

## Vista local

Desde la raíz del proyecto, con Node.js 24 LTS o una versión compatible con las dependencias, ejecutar lo siguiente.

```sh
npm ci
npm run dev
```

Abrir [localhost en el puerto 3000](http://localhost:3000). Para comprobar la versión de producción, detener primero el servidor de desarrollo y ejecutar los dos comandos siguientes.

```sh
npm run build
npm start
```

La web se puede revisar sin credenciales. Mientras falte la configuración de correo, cada formulario lo indica antes de los campos, valida en el navegador y evita transmitir los datos. Una petición válida enviada directamente a la API obtiene un error 503. No se guardan solicitudes para su posterior envío.

## Publicación en Vercel

1. Incorporar el proyecto a Vercel con esta carpeta como raíz y el ajuste preestablecido Next.js. Mantener la instalación con el archivo de bloqueo y el comando de compilación predeterminado. La aplicación usa el entorno de ejecución de Node.js para los dos endpoints.
2. Configurar las variables de la tabla en el entorno correspondiente. En local, copiar `.env.example` como `.env.local` y editar solo la copia. No utilizar el prefijo `NEXT_PUBLIC_` para los secretos.
3. Verificar el dominio remitente en Resend y los buzones de destino. Volver a desplegar al cambiar variables o contenido. Configurar el dominio definitivo en `SITE_URL` antes de habilitar la indexación pública.
4. Revisar los pendientes institucionales y el tratamiento de datos. En un entorno de prueba autorizado, enviar una solicitud y una consulta con datos de prueba y comprobar ambos buzones. El identificador de Resend confirma la aceptación de la petición. La recepción en destino se verifica en el buzón.
5. Revisar la versión desplegada en escritorio y móvil, el acceso a `/robots.txt`, `/sitemap.xml`, las etiquetas canónicas, las imágenes sociales y los enlaces aprobados.

| Variable                                                                  | Función                                                                                                                                 |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`                                                                | Origen público con protocolo y sin ruta. El valor alternativo es el dominio automático de Vercel o `http://localhost:3000` en local.    |
| `INSTITUTION_EMAIL`                                                       | Única dirección publicada, en contacto, pie de página y datos estructurados. Debe estar confirmada.                                     |
| `RESEND_API_KEY`                                                          | Clave de envío privada de Resend.                                                                                                       |
| `MAIL_FROM`                                                               | Dirección simple de un dominio verificado por el proveedor.                                                                             |
| `CONTACT_TO`                                                              | Buzón privado que recibe las consultas y, por defecto, las solicitudes.                                                                 |
| `MEMBERSHIP_TO`                                                           | Destino opcional de membresía.                                                                                                          |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `RATE_LIMIT_SECRET` | Conjunto opcional para compartir límites entre instancias. Usar el endpoint HTTPS de Redis y un secreto independiente de alta entropía. |

Antes de abrir los formularios al público se recomienda configurar los tres valores del límite compartido. Cuando solo hay parte de la configuración o Redis falla, la API devuelve 503. Sin los tres valores, se usa memoria temporal por proceso. Ese contador se pierde en reinicios y no se comparte entre funciones.

## Contenidos y recursos

| Ubicación                                           | Edición                                                                                                                                                                                                                                                                             |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/config/institution.ts`                         | Marca, imágenes, perfiles, redes sociales y ruta de los estatutos.                                                                                                                                                                                                                  |
| `src/config/site.ts`                                | Navegación, rutas legales y origen público.                                                                                                                                                                                                                                         |
| `src/messages/es.ts`                                | Textos en español, SEO, etiquetas accesibles y mensajes de validación.                                                                                                                                                                                                              |
| `src/messages/en.ts`                                | Borrador vacío. Completar y registrar en `src/messages/index.ts` tras aprobar la traducción. Solo el español está activo.                                                                                                                                                           |
| `src/content/resources.ts`                          | Enlaces reales por línea de actividad y párrafos de cada documento legal. Los documentos vacíos muestran su estado de revisión y quedan fuera del sitemap con `noindex`.                                                                                                            |
| `src/app/styles/base.css`                           | Variables de marca, tipografía, espaciado, foco y contraste.                                                                                                                                                                                                                        |
| `src/components`                                    | Secciones, cabecera, pie, diálogos, formularios y elementos reutilizables.                                                                                                                                                                                                          |
| `src/lib/validation.ts`                             | Esquemas Zod compartidos por React Hook Form y los endpoints.                                                                                                                                                                                                                       |
| `src/lib/server`                                    | Control de solicitudes, límites y entrega de correo.                                                                                                                                                                                                                                |
| `public/branding`, `public/images`, `src/app/fonts` | Recursos optimizados para la web. Las licencias de las fuentes están en `public/fonts`.                                                                                                                                                                                             |
| `recursos/originales`                               | Los 43 archivos descargados de la [carpeta institucional de Google Drive](https://drive.google.com/drive/folders/1RXGggpXStlaDZK5z6OIVNgrMbjHCiFOE?usp=sharing). El inventario de identificadores y tamaños está en `recursos/drive.json`. Los originales quedan fuera de `public`. |

Se mantiene el logotipo horizontal oficial. El favicon procede del emblema de la marca. La portada gráfica y la segunda mesa de trabajo de Illustrator se usan en Misión y Membresía. La guía identifica el azul `#08172a`, el dorado `#8c7954`, el tono claro `#d9c99a`, el blanco y Montserrat Regular y Bold. La web emplea Montserrat local, incluidos los pesos intermedios entregados, y Source Serif 4 como complemento editorial en los títulos. Los textos pequeños sobre blanco utilizan una variante más oscura para mejorar la legibilidad.

Las cuatro escenas de arquitectura y banderas son ilustraciones fotográficas provisionales generadas con ImageGen. Los [prompts y archivos finales](recursos/imagenes.md) permiten identificar cada recurso. No muestran una sede ni actividades acreditadas de la asociación. Ninguna imagen de una persona se generó para los perfiles.

## Datos por confirmar

- Confirmar la **denominación registral**. El identificador visual es LEGAL Block Int. En la línea pequeña del PNG horizontal se lee «Desentralizadas». El logotipo se conserva intacto. Los textos editables emplean «Descentralizadas», conforme al encargo. Solicitar, si procede, una variante corregida al titular.
- Completar los **perfiles de fundadores**. El encargo identifica los cargos de presidencia y vicepresidencia. Cargar retratos autorizados en `public/founders` e incorporar a cada perfil los campos `name`, `portrait`, `biography`, `expertise`, `experience`, `education` y `linkedin`. El archivo llamado foto de perfil es la marca vertical.
- Confirmar los **canales de contacto**, incluidos el correo que se puede publicar, los buzones internos, el dominio público y las direcciones oficiales de las redes. Los buzones internos y la clave quedan en el servidor.
- Incorporar los **documentos institucionales**. Tras recibir los estatutos, poner el PDF en `public/documents` y asignar su ruta a `bylaws`. Incorporar únicamente textos aprobados del aviso legal, la política de privacidad y la política de cookies. Revisar también los consentimientos y el uso de los proveedores antes de recibir datos reales.
- Aprobar o sustituir las **ilustraciones** y confirmar la **traducción inglesa**. No hay selector de idioma, publicaciones, alianzas, convocatorias, cuotas ni perfiles ficticios.

## API, privacidad y límites

Los endpoints `POST /api/contact` y `POST /api/membership` consumen JSON. Ambos reciben `name`, `email`, `jurisdiction` y `consent` con valor booleano verdadero. El campo trampa `website` debe estar vacío o ausente.

- Contacto recibe `reason` y `message`. Las opciones se definen en `src/lib/validation.ts`.
- Membresía recibe `country`, `profession`, `organization`, `specialty`, `motivation` y opcionalmente `linkedin`. El perfil debe ser una dirección HTTPS de LinkedIn.
- El contrato acepta `kind` si coincide con la ruta. Se rechazan propiedades adicionales, campos vacíos, controles en líneas simples, cuerpos mayores de 24 KiB y solicitudes web de origen cruzado.
- El límite es de cinco intentos por formulario cada diez minutos. En Vercel se usa el [encabezado de IP de la plataforma](https://vercel.com/docs/headers/request-headers#x-vercel-forwarded-for) convertido en identificador HMAC. Fuera de Vercel se aplica un contador común por formulario. Si se cambia de proveedor, adaptar la obtención de IP al proxy de confianza.
- Los correos se envían como texto simple con remitente y destino controlados por el servidor. La dirección introducida se usa como `reply_to`. La respuesta de [Resend](https://resend.com/docs/api-reference/emails/send-email) debe incluir un identificador para mostrar la confirmación. La aplicación no guarda el contenido en una base de datos ni lo escribe en registros.
- Los códigos de error distinguen datos inválidos (400), origen rechazado (403), tamaño (413), formato (415), límite (429), error del proveedor (502) y servicio no disponible (503). El navegador conserva los campos ante un error.
- Se aplica una [política de seguridad de contenido con nonce](https://nextjs.org/docs/app/guides/content-security-policy) por documento. No se instalaron analítica, rastreadores ni fuentes remotas.

## Verificación

```sh
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npx playwright install chromium webkit
npm run test:e2e
npm audit --omit=dev
```

Las pruebas de Playwright arrancan su propio servidor de producción en el puerto 3100, sin credenciales. Incluyen escritorio, Pixel 5 e iPhone 13 emulados, comprobaciones con axe, menús, teclado, galería, rutas legales, enlaces, formularios y anchos de 320 a 1920 píxeles. En Windows, si se prefiere Chrome ya instalado, se puede definir `CHROME_CHANNEL=chrome` para las pruebas de Chromium. La emulación y las auditorías automáticas se complementan con revisión visual y pruebas en dispositivos físicos antes del lanzamiento.

Los [resultados de la revisión local](revision/README.md) incluyen capturas y un informe de Lighthouse. Las métricas dependen del equipo, la red y el despliegue.
