import type { Metadata } from "next";
import { Lato, Noto_Sans } from "next/font/google";
import {
  GcdsBreadcrumbs,
  GcdsFooter,
  GcdsHeader,
  GcdsSearch,
} from "@gcds-core/components-react";
import "@gcds-core/components-react/gcds.css";
import "../styles/app.css";

const notoSans = Noto_Sans({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-sans",
  subsets: ["latin"],
});

const lato = Lato({
  weight: ["400", "700"],
  variable: "--font-lato",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Government of Canada form",
  description: "A Government of Canada form starter built with GC Forms.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${notoSans.variable} ${lato.variable}`}>
      <body>
        <div className="flex min-h-full flex-col bg-white">
          <GcdsHeader
            langHref="https://www.canada.ca/fr.html"
            skipToHref="#main-content"
          >
            <GcdsSearch slot="search" />
            <GcdsBreadcrumbs slot="breadcrumb" />
          </GcdsHeader>

          {children}

          <GcdsFooter
            display="full"
            subLinks={{
              "Social media": "https://www.canada.ca/en/social.html",
              "Mobile applications":
                "https://www.canada.ca/en/mobile.html",
              "About Canada.ca": "https://www.canada.ca/en/government/about.html",
              "Terms and conditions":
                "https://www.canada.ca/en/transparency/terms.html",
              Privacy:
                "https://www.canada.ca/en/transparency/privacy.html",
            }}
          />
        </div>
      </body>
    </html>
  );
}
