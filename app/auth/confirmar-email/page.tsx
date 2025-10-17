"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function ConfirmEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="mb-8">
          <Link href="/" className="inline-block">
            <Image
              src="/images/logo.jpg"
              alt="StudentBoard"
              width={120}
              height={40}
              className="mx-auto"
            />
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <svg
              className="h-8 w-8 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold">¡Revisa tu email!</h1>
            <p className="text-muted-foreground">
              Te hemos enviado un enlace de confirmación a tu correo electrónico.
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-sm text-left space-y-2">
            <p className="font-medium">Pasos a seguir:</p>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
              <li>Abre tu correo electrónico</li>
              <li>Busca el email de StudentBoard</li>
              <li>Haz clic en el enlace de confirmación</li>
              <li>Inicia sesión y completa tu perfil</li>
            </ol>
          </div>

          <p className="text-sm text-muted-foreground">
            ¿No has recibido el email? Revisa tu carpeta de spam o{" "}
            <button className="text-primary hover:underline">
              reenvía el correo
            </button>
          </p>

          <Button asChild className="w-full">
            <Link href="/auth/login">
              Ir a iniciar sesión
            </Link>
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">
          ¿Necesitas ayuda?{" "}
          <Link href="/contacto" className="text-primary hover:underline">
            Contáctanos
          </Link>
        </p>
      </div>
    </div>
  )
}
