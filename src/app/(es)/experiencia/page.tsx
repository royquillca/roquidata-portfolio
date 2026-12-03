import { pageMetadata } from "@/lib/page-metadata";
import { ExperiencePage } from "@/views/experience";

export const metadata = pageMetadata("es", "/experiencia");

export default function Page() {
  return <ExperiencePage locale="es" />;
}
