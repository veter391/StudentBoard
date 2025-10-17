"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Error:", error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-orange-50 px-4">
      <div className="text-center max-w-2xl">
        {/* Error Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-red-100 to-orange-100">
            <AlertTriangle className="h-16 w-16 text-red-600" />
          </div>
        </div>

        {/* Message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          ¡Oops! Algo salió mal
        </h1>
        <p className="text-lg text-gray-600 mb-2 max-w-md mx-auto">
          Lo sentimos, ha ocurrido un error inesperado. Estamos trabajando para solucionarlo.
        </p>

        {process.env.NODE_ENV === "development" && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-left">
            <p className="text-sm font-mono text-red-800 break-all">
              {error.message}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button
            onClick={reset}
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary"
          >
            <RefreshCw className="h-5 w-5 mr-2" />
            Intentar de nuevo
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">
              <Home className="h-5 w-5 mr-2" />
              Ir al Inicio
            </Link>
          </Button>
        </div>

        {/* Support message */}
        <p className="mt-8 text-sm text-gray-500">
          Si el problema persiste, por favor contacta a soporte.
        </p>
      </div>
    </div>
  )
}
