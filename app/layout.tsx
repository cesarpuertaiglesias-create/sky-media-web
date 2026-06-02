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
  title: "Sky Media Agency - Convierte tu negocio en una marca que vende",
  description: "Agencia de contenido estratégico para Instagram y TikTok. Transformamos negocios locales en marcas que generan clientes en redes sociales.",
  keywords: "agencia contenido, Instagram, TikTok, marketing digital, negocios locales",
  authors: [{ name: "Sky Media Agency" }],
  openGraph: {
    title: "Sky Media Agency - Convierte tu negocio en una marca que vende",
    description: "Agencia de contenido estratégico para negocios locales",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}
