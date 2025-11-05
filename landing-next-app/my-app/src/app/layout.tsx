import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import type { Metadata } from "next";
import BootstrapClient from "./bootstrap-client";

export const metadata: Metadata = {
  title: "Landing Page Example",
  description: "Landing page with fade in/out scroll animation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <BootstrapClient /> {/* Memanggil inisialisasi bootstrap di client */}
        {children}
      </body>
    </html>
  );
}
