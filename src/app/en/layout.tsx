import type { Metadata } from "next";
import { SiteLayout } from "@/views/site-layout";
import { site } from "@/profile";

export const metadata: Metadata = {
  title: { default: "Roy Quillca", template: "%s · Roy Quillca" },
  metadataBase: new URL(site.url),
  icons: { icon: "/icon.png" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
