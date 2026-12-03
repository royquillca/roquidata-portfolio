import { pageMetadata } from "@/lib/page-metadata";
import { CvPage } from "@/views/info-pages";

export const metadata = pageMetadata("es", "/cv");

export default function Page() {
  return <CvPage locale="es" />;
}
