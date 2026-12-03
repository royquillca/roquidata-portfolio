import { pageMetadata } from "@/lib/page-metadata";
import { ContactPage } from "@/views/info-pages";

export const metadata = pageMetadata("en", "/contacto");

export default function Page() {
  return <ContactPage locale="en" />;
}
