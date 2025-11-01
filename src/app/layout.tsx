import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import "../styles/novacept.css";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

const ibmPlex = IBM_Plex_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BBC POC",
  description:
    "Tried to make the similar of BBC",
  keywords: "news, world news, sport, weather, bbc, poc",
  authors: [{ name: "BBC" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    title: "BBC",
    description: "POC",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={ibmPlex.className}>
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
        />
        <link rel="icon" href="/images/bbc-logo.png" type="image/png" />
      </head>
      <body>
        <Header />
        <div id="root" className="min-vh-100">{children}</div>
        <Footer />
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"
          async
        />
      </body>
    </html>
  );
}
