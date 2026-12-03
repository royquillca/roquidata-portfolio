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
4. Pulsa **Deploy**. Prueba primero la dirección `.vercel.app`, el botón de correo y la descarga en `/cv`.

## Dominio en Donweb

1. En el proyecto de Vercel, abre **Settings → Domains** y añade `roquidata.com`.
2. En la zona DNS de Donweb, usa exactamente los registros que indique Vercel para ese proyecto. Actualiza los registros web existentes que entren en conflicto con el nuevo destino. Conserva los registros de correo MX y TXT (SPF, DKIM y DMARC).
3. Espera a que Vercel verifique el dominio y emita el certificado. Comprueba `https://roquidata.com` y `https://roquidata.com/cv`. Si también quieres usar `www`, añádelo en Vercel y configura su redirección al dominio principal.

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
| `/cv` | `/en/resume` | Descarga del CV en español |

Los enlaces al CV y a GitHub abren una pestaña nueva. El PDF se sirve desde `/cv/roy-quillca-de.pdf`. El tema sigue la preferencia del sistema hasta que el visitante elige uno, y esa elección se guarda en el navegador.

- **CV.** Sustituye `public/cv/roy-quillca-de.pdf` manteniendo el nombre. Ajusta el número de páginas en `src/views/info-pages.tsx` si cambia. El PDF original incluye un número de teléfono y un correo. Cualquier visitante podrá descargarlo cuando publiques.
- **Perfil y correo.** Edita `src/profile.ts`. El contacto del sitio es `contact@roquidata.com`.
- **Artículo.** Cuando lo tengas, agrega las rutas en `src/app/(es)/articulos` y `src/app/en/articles`. Registra las rutas equivalentes en `src/lib/locale.ts` para actualizar también los enlaces alternativos y el sitemap.
- **Diseño.** Los estilos globales están en `src/app/globals.css`.

## CommerceFlow

La demo local ilustra las capas Bronze, Silver y Gold con dos órdenes de ejemplo. El botón **Abrir en GitHub** lleva al repositorio configurado en `src/profile.ts`.


## Formulario de contacto con Resend

La página de contacto usa un formulario bilingüe con planilla seleccionada por defecto y una alternativa freelance. `POST /api/contact` envía un correo de texto mediante la API de Resend, siempre a `contact@roquidata.com`. El correo del visitante se usa en `reply_to` para responder directamente. No se envían confirmaciones automáticas al visitante.

1. Verifica tu dominio de envío en [Resend](https://resend.com/docs/dashboard/domains/introduction). La recepción en `contact@roquidata.com` debe estar configurada en tu proveedor de correo.
2. Copia `.env.example` a `.env.local` y configura `RESEND_API_KEY` y `RESEND_FROM_EMAIL`. El remitente debe pertenecer al dominio verificado, por ejemplo `Roquidata <contact@roquidata.com>`. Reinicia el servidor local después de cambiar variables.
3. Configura las mismas variables en Vercel y vuelve a desplegar. Son variables exclusivas del servidor; no uses el prefijo `NEXT_PUBLIC_`.
4. Realiza un envío de prueba desde cada opción y comprueba la recepción y la respuesta al remitente. Sin credenciales, el formulario muestra un error y mantiene los datos para reintentar o usar el correo directo.

`PORTFOLIO_ENABLE_FREELANCE=false` oculta la opción freelance y hace que el servidor rechace ese tipo de solicitud. El endpoint valida los campos, limita el cuerpo a 12 KB, rechaza otros orígenes e incluye un honeypot y un límite de cinco intentos cada diez minutos por IP (o correo cuando no hay IP del proxy). El límite es en memoria por instancia; para un límite compartido entre instancias configura una regla en el hosting. No se registran mensajes ni claves en logs. Los errores del proveedor no se devuelven al navegador.

Pruebas sin correos reales: `node --experimental-strip-types --test tests/contact.test.mjs`. Referencia de la integración: [API de envío de Resend](https://resend.com/docs/api-reference/emails/send-email).
