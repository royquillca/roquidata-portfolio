import { pageMetadata } from "@/lib/page-metadata";
import { Home } from "@/views/home";

export const metadata = pageMetadata("en", "/");

export default function Page() {
  return <Home locale="en" />;
}
