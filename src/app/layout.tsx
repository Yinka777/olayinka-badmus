import "./globals.css";
import { fontVariables } from "./typography";
import { PageTransitionProvider } from "@/components/transitions/PageTransitionProvider";
import { SiteNavigation } from "@/components/navigation/SiteNavigation";
import { getPageMetadata } from "@/lib/metadata";
import type { Viewport } from "next";

export async function generateMetadata() {
  return getPageMetadata();
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#9c9da4",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-full flex flex-col">
        <PageTransitionProvider>
          <SiteNavigation
            title="olayinka"
            subtitle={"ola-yimika\nwealth - surrounds me"}
          />


          {children}
        </PageTransitionProvider>
      </body>
    </html>
  );
}
