import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Synoptic — Dashboard Cuaca",
    template: "%s | Synoptic",
  },
  description:
    "Jelajahi dashboard cuaca Synoptic dengan ringkasan kondisi, prakiraan per jam dan 5 hari, serta rekomendasi aktivitas. Data saat ini merupakan simulasi lokal.",
  applicationName: "Synoptic",
  keywords: [
    "Synoptic",
    "dashboard cuaca",
    "prakiraan cuaca",
    "cuaca Indonesia",
    "informasi cuaca",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Synoptic",
    title: "Synoptic — Dashboard Cuaca",
    description:
      "Dashboard cuaca responsif dengan ringkasan kondisi dan prakiraan. Menggunakan data simulasi lokal.",
  },
  twitter: {
    card: "summary",
    title: "Synoptic — Dashboard Cuaca",
    description:
      "Dashboard cuaca dengan ringkasan kondisi dan prakiraan berbasis data simulasi lokal.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
