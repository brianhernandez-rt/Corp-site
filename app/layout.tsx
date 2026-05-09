import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Rutter — The Unified API for integrated B2B financial products",
    template: "%s · Rutter",
  },
  description:
    "Rutter is how fintechs and banks ship integrated financial products. One platform for unified API, MCP, and embedded application layer, across every system of record.",
  metadataBase: new URL("https://rutter.example.com"),
  openGraph: {
    title: "Rutter — The Unified API for integrated B2B financial products",
    description:
      "Build the Financial OS for modern businesses. One platform across every system of record.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
