import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "StudentBoard - Conectando estudiantes con su futuro profesional",
    template: "%s | StudentBoard"
  },
  description: "Plataforma gratuita para estudiantes que buscan prácticas, empleos y oportunidades profesionales en España. Conecta con empresas líderes y encuentra tu próximo desafío.",
  keywords: ["estudiantes", "prácticas", "empleos", "oportunidades", "becas", "España", "trabajos", "internships", "carrera profesional"],
  authors: [{ name: "StudentBoard" }],
  creator: "StudentBoard",
  publisher: "StudentBoard",
  metadataBase: new URL("https://studentboard.es"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: '/icon',
    apple: '/apple-icon',
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://studentboard.es",
    title: "StudentBoard - Conectando estudiantes con su futuro profesional",
    description: "Plataforma gratuita para estudiantes que buscan prácticas, empleos y oportunidades profesionales en España.",
    siteName: "StudentBoard",
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'StudentBoard - Conectando estudiantes con su futuro profesional',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StudentBoard - Conectando estudiantes con su futuro profesional",
    description: "Encuentra tu próxima oportunidad profesional en StudentBoard",
    images: ['/opengraph-image'],
  },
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
