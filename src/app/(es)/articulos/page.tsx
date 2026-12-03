import { pageMetadata } from "@/lib/page-metadata";
import { ArticlesPage } from "@/views/info-pages";

export const metadata = pageMetadata("es", "/articulos");

export default function Page() {
  return <ArticlesPage locale="es" />;
}
