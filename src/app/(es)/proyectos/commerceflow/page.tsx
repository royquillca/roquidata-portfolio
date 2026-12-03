import { pageMetadata } from "@/lib/page-metadata";
import { CommerceFlowPage } from "@/views/commerceflow";

export const metadata = pageMetadata("es", "/proyectos/commerceflow");

export default function Page() {
  return <CommerceFlowPage locale="es" />;
}
