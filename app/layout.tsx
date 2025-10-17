import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudentBoard - Conectando estudiantes con su futuro profesional",
  description: "Plataforma gratuita para estudiantes que buscan prácticas, empleos y oportunidades profesionales en España",
  keywords: ["estudiantes", "prácticas", "empleos", "oportunidades", "becas", "España"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
