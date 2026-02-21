import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "zkPrescription - Recetas Médicas Internacionales",
  description: "Valida tus recetas médicas en cualquier parte del mundo con privacidad garantizada mediante pruebas criptográficas Zero-Knowledge.",
  keywords: ["recetas médicas", "internacional", "blockchain", "privacidad", "salud", "zk-proof"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
