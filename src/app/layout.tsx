import "./globals.css";
import { fontVariables } from "./typography";
import { PageTransitionProvider } from "@/components/transitions/PageTransitionProvider";
import { SiteNavigation } from "@/components/navigation/SiteNavigation";
import { getPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return getPageMetadata();
}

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
