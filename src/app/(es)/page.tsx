import { pageMetadata } from "@/lib/page-metadata";
import { Home } from "@/views/home";

export const metadata = pageMetadata("es", "/");

export default function Page() {
  return <Home locale="es" />;
}
