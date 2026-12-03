import { pageMetadata } from "@/lib/page-metadata";
import { ExperiencePage } from "@/views/experience";

export const metadata = pageMetadata("en", "/experiencia");

export default function Page() {
  return <ExperiencePage locale="en" />;
}
