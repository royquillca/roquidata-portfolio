import { pageMetadata } from "@/lib/page-metadata";
import { ProjectsPage } from "@/views/info-pages";

export const metadata = pageMetadata("es", "/proyectos");

export default function Page() {
  return <ProjectsPage locale="es" />;
}
