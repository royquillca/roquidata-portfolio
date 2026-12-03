import { SiteLayout } from "@/views/site-layout";

export default function GlobalNotFound() {
  return (
    <SiteLayout locale="es">
      <div className="page-intro">
        <h1>Página no encontrada</h1>
        <a className="button button-primary" href="/">Volver al inicio</a>
      </div>
    </SiteLayout>
  );
}
