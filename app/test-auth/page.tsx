"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"

export default function TestAuthPage() {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkSession()
  }, [])

  const checkSession = async () => {
    const { data: { session: currentSession } } = await supabase.auth.getSession()
    setSession(currentSession)
    setLoading(false)
  }

  const clearAllCookies = () => {
    const cookies = document.cookie.split(";")
    for (const cookie of cookies) {
      const eqPos = cookie.indexOf("=")
      const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim()
      document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"
    }
    alert("Todas las cookies eliminadas. Recarga la página.")
  }

  const logout = async () => {
    await supabase.auth.signOut()
    window.location.href = "/"
  }

  if (loading) {
    return <div className="p-8">Cargando...</div>
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Test de Autenticación</h1>

      <div className="mb-6 space-y-4">
        <div className="p-4 bg-gray-100 rounded">
          <h2 className="font-bold mb-2">Estado de Sesión:</h2>
          {session ? (
            <div className="space-y-2">
              <p className="text-green-600 font-bold">✓ AUTENTICADO</p>
              <p><strong>Email:</strong> {session.user.email}</p>
              <p><strong>Role:</strong> {session.user.user_metadata?.role || 'No definido'}</p>
              <p><strong>User ID:</strong> {session.user.id}</p>
            </div>
          ) : (
            <p className="text-red-600 font-bold">✗ NO AUTENTICADO</p>
          )}
        </div>

        <div className="p-4 bg-gray-100 rounded">
          <h2 className="font-bold mb-2">Cookies del navegador:</h2>
          <pre className="text-xs overflow-auto max-h-40 bg-white p-2 rounded">
            {document.cookie || 'No hay cookies'}
          </pre>
        </div>
      </div>

      <div className="space-x-4">
        <Button onClick={checkSession}>
          Verificar Sesión de Nuevo
        </Button>
        <Button onClick={clearAllCookies} variant="destructive">
          Borrar TODAS las Cookies
        </Button>
        {session && (
          <Button onClick={logout} variant="outline">
            Cerrar Sesión
          </Button>
        )}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded">
        <h2 className="font-bold mb-2">Instrucciones:</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Si dice &quot;AUTENTICADO&quot; pero sigues viendo el loop, el problema es el middleware</li>
          <li>Si dice &quot;NO AUTENTICADO&quot;, haz clic en &quot;Borrar TODAS las Cookies&quot; y prueba a hacer login de nuevo</li>
          <li>Después de borrar cookies, ve a <a href="/auth/login" className="text-blue-600 underline">/auth/login</a></li>
        </ol>
      </div>
    </div>
  )
}
