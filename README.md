# roquidata.com

Portafolio de Roy Quillca. Next.js App Router, TypeScript y Tailwind CSS. Las páginas en español e inglés se generan durante el build. La portada y las páginas de contenido usan Server Components. Los controles de navegación y tema, y la demo de CommerceFlow, usan Client Components. La ilustración de portada se sirve como WebP local.

## Desarrollo local

Usa Node.js 24 LTS y tu instalación de pnpm 12.8.1. Extrae el ZIP en una carpeta nueva y abre una terminal en la carpeta que contiene `package.json` y `pnpm-lock.yaml`. Los archivos del ZIP están en su raíz.

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

Abre <http://localhost:3000>. Para verificar y ejecutar la versión de producción, detén el servidor de desarrollo y ejecuta:

```sh
pnpm typecheck
pnpm build
pnpm start
```

El proyecto incluye el lockfile y evita depender de variables de entorno para arrancar en local.

## Publicación en Vercel

1. Crea un repositorio privado en GitHub. Sube los archivos extraídos a la raíz del repositorio. Si trabajas con Git desde la terminal, desde esa carpeta puedes ejecutar:

   ```sh
   git init -b main
   git add .
   git commit -m "Add Roquidata portfolio"
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

2. En Vercel, selecciona **Add New → Project**, importa el repositorio y elige **Next.js** si se te pide. Mantén la raíz en `./` y Node.js en **24.x**. `vercel.json` fija el uso de pnpm **12.8.1** en los pasos de instalación y compilación.
3. Para publicar el portafolio personal en **Hobby**, configura `PORTFOLIO_ENABLE_FREELANCE=false` en **Environment Variables** de Production y Preview antes del despliegue. Se mantiene el contacto para vacantes en planilla. Para mostrar también el llamado comercial freelance, despliega con un plan que admita ese uso y deja la variable sin definir. Consulta los [términos de Vercel](https://vercel.com/legal/terms).
4. Pulsa **Deploy**. Prueba primero la dirección `.vercel.app`, el formulario de contacto y el PDF en `/cv/roy-quillca-de.pdf`.

## Dominio en Donweb

1. En el proyecto de Vercel, abre **Settings → Domains** y añade `roquidata.com`.
2. En la zona DNS de Donweb, usa exactamente los registros que indique Vercel para ese proyecto. Actualiza los registros web existentes que entren en conflicto con el nuevo destino. Conserva los registros de correo MX y TXT (SPF, DKIM y DMARC).
3. Espera a que Vercel verifique el dominio y emita el certificado. Comprueba `https://roquidata.com` y `https://roquidata.com/cv/roy-quillca-de.pdf`. Si también quieres usar `www`, añádelo en Vercel y configura su redirección al dominio principal.

[Guía oficial de dominios de Vercel](https://vercel.com/docs/domains/set-up-custom-domain)

## Rutas y contenido

| Español | English | Contenido |
| --- | --- | --- |
| `/` | `/en` | Presentación y proyecto destacado |
| `/experiencia` | `/en/experience` | Trayectoria y competencias |
| `/proyectos` | `/en/projects` | CommerceFlow y ejemplos de diseño |
| `/proyectos/commerceflow` | `/en/projects/commerceflow` | Caso de estudio y demo |
| `/articulos` | `/en/articles` | Próximo artículo de Context Engineering |
| `/contacto` | `/en/contact` | Opciones de contacto por correo |
| `/cv/roy-quillca-de.pdf` | `/en/resume/roy-quillca-de.pdf` | PDF del CV, abierto directamente en otra pestaña |

Los enlaces al CV y a GitHub abren una pestaña nueva. El CV abre directamente el PDF del idioma activo, sin página intermedia y con `Content-Disposition: inline`. `/cv`, `/en/resume` y `/en/cv` devuelven 404 y no se incluyen en el sitemap. El tema sigue la preferencia del sistema hasta que el visitante elige uno, y esa elección se guarda en el navegador.

- **CV.** La versión ES está en `public/cv/roy-quillca-de.pdf` y la versión EN en `public/en/resume/roy-quillca-de.pdf`. Por ahora ambos archivos contienen el CV en español; para publicar la traducción, sustituye únicamente el PDF de EN manteniendo su nombre. Las URLs se definen en `site.cv` en `src/profile.ts`. El PDF original incluye un número de teléfono y un correo. Cualquier visitante podrá descargarlo cuando publiques.
- **Perfil y correo.** Edita `src/profile.ts` para los datos públicos. El destinatario privado está únicamente en `src/lib/gmail-delivery.ts`; no se publica en las páginas ni en enlaces `mailto:`.
- **Artículo.** Cuando lo tengas, agrega las rutas en `src/app/(es)/articulos` y `src/app/en/articles`. Registra las rutas equivalentes en `src/lib/locale.ts` para actualizar también los enlaces alternativos y el sitemap.
- **Diseño.** Los estilos globales están en `src/app/globals.css`.

## CommerceFlow

La demo local ilustra las capas Bronze, Silver y Gold con dos órdenes de ejemplo. El botón **Abrir en GitHub** lleva al repositorio configurado en `src/profile.ts`.


## Formulario de contacto con Nodemailer y Gmail

La página de contacto usa un formulario bilingüe con planilla seleccionada por defecto y una alternativa freelance. `POST /api/contact` usa Nodemailer (gratuito) y SMTP de Gmail con TLS para enviar a la cuenta personal del propietario. La cabecera `Reply-To` contiene el correo del visitante para responder desde Gmail. El destinatario y remitente permanecen fijados en el servidor. No hay respuestas automáticas al visitante, Resend, Google Cloud Console, OAuth ni configuración de MX o buzones profesionales.

1. Activa la verificación en dos pasos de tu cuenta de Gmail y crea una [contraseña de aplicación](https://myaccount.google.com/apppasswords) con el nombre `Portfolio Roquidata`. No hace falta crear un proyecto en Google Cloud. La disponibilidad de esta opción depende de tu cuenta; consulta la [ayuda de Google](https://support.google.com/accounts/answer/185833?hl=es).
2. En `.env.local` configura `GMAIL_APP_PASSWORD` con esa contraseña de aplicación de 16 caracteres; se aceptan los espacios con los que Google la muestra. No uses tu contraseña habitual ni la pegues en el chat, código o Git. El archivo está ignorado por Git. En Vercel, guarda esta variable como secreto del servidor. El transporte usa `smtp.gmail.com:465` con TLS y tiempos de espera limitados.
3. No hay CAPTCHA ni servicios antispam externos que configurar. La comprobación del formulario se prepara automáticamente en el mismo servidor. `GMAIL_APP_PASSWORD` es el único secreto necesario; también firma los tokens locales, por lo que no debe tener prefijo `NEXT_PUBLIC_`.
4. Configura `GMAIL_APP_PASSWORD` en Vercel y vuelve a desplegar; reinicia `pnpm dev` después de cambiarla en local. Las variables antiguas de Resend, OAuth y Turnstile ya no se usan y se pueden eliminar. Si cambias la contraseña habitual de Google, puede ser necesario generar otra contraseña de aplicación.
5. Realiza un envío de prueba desde cada opción y comprueba la recepción en Gmail y que Responder use el correo del visitante. Los estados de enviando, enviado, error y límite de intentos son visibles. Ante un error se conservan los datos para reintentar con una verificación nueva. No se considera enviado hasta que el servidor SMTP acepta al destinatario; eso confirma aceptación por Gmail, no lectura del correo. El hosting debe permitir conexiones salientes al puerto 465.

`PORTFOLIO_ENABLE_FREELANCE=false` oculta la opción freelance y hace que el servidor rechace ese tipo de solicitud. El endpoint valida campos y cabeceras, limita el cuerpo a 12 KB, exige el mismo origen e incluye un honeypot. `GET /api/contact`, con una cabecera propia del formulario, emite un token firmado válido para ese hostname, con una espera mínima de tres segundos y caducidad de treinta minutos. La preparación comienza al abrir el formulario para no añadir pasos al visitante. El servidor rechaza firmas alteradas y tokens reutilizados en la misma instancia; el navegador solicita otro token después de cada intento. Esta comprobación reduce envíos ciegos y reintentos, pero no identifica humanos ni sustituye un CAPTCHA: un bot capaz de cargar y esperar puede obtener un token.

Se limitan cinco intentos por correo y por IP cada diez minutos y treinta intentos totales por instancia en ese período. Los límites y el registro de tokens usados viven en memoria y se reinician con la instancia; no son globales entre instancias del hosting. La cabecera de IP debe proceder de un proxy de confianza. No se registran mensajes ni credenciales en logs ni se devuelven detalles privados de errores al navegador. Se evita cualquier servicio antispam externo.

El correo de destino no aparece en HTML, enlaces, componentes cliente ni en sus respuestas de error. Esto dificulta la extracción desde el sitio, pero no elimina copias ya indexadas ni protege una dirección incluida en archivos descargables: el CV original contiene un correo y sigue siendo público. Sustitúyelo por una versión sin datos de contacto si necesitas proteger también ese documento. No existe protección absoluta contra spam.

Pruebas sin correos reales: `node --experimental-strip-types --test tests/contact.test.mjs`. Referencia del envío: [Nodemailer con Gmail](https://nodemailer.com/guides/using-gmail).
