import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nieto & Asociados | Firma de Abogados",
  description:
    "Firma de abogados con más de 20 años de experiencia en derecho civil, penal, laboral, familiar y corporativo. Consulta gratuita disponible.",
  keywords: "abogados, firma de abogados, derecho civil, derecho penal, asesoría legal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
