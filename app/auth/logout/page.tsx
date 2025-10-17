"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase/client"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function LogoutPage() {
  const [isLoggingOut, setIsLoggingOut] = useState(true)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const logout = async () => {
      try {
        // Sign out from Supabase
        await supabase.auth.signOut()

        // Clear all auth-related cookies
        const cookies = document.cookie.split(";")
        for (const cookie of cookies) {
          const eqPos = cookie.indexOf("=")
          const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim()
          if (name.includes('sb-')) {
            document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"
          }
        }

        setSuccess(true)
      } catch (error) {
        console.error('Logout error:', error)
        setSuccess(true) // Still show success to let user continue
      } finally {
        setIsLoggingOut(false)
      }
    }

    logout()
  }, [])

  if (isLoggingOut) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-4">
          <Spinner size="lg" />
          <p className="text-gray-600">Cerrando sesión...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center space-y-6 max-w-md p-8 bg-white rounded-lg shadow-lg">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">Sesión Cerrada</h1>
          <p className="text-gray-600">
            Has cerrado sesión exitosamente. Tu sesión ha sido eliminada.
          </p>
        </div>
        <div className="space-y-3">
          <Button asChild className="w-full">
            <Link href="/auth/login">
              Iniciar Sesión Nuevamente
            </Link>
          </Button>
          <Button variant="outline" asChild className="w-full">
            <Link href="/">
              Volver al Inicio
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
