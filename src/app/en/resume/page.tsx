import { pageMetadata } from "@/lib/page-metadata";
import { CvPage } from "@/views/info-pages";

export const metadata = pageMetadata("en", "/cv");

export default function Page() {
  return <CvPage locale="en" />;
}
