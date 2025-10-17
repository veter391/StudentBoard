"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { useToast } from "@/components/ui/use-toast"
import { Mail, CheckCircle } from "lucide-react"

export const dynamic = 'force-dynamic'

export default function ConfirmEmailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [code, setCode] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [email, setEmail] = useState("")

  useEffect(() => {
    const emailParam = searchParams.get("email")
    if (emailParam) {
      setEmail(emailParam)
    }
  }, [searchParams])

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !code) return

    setIsVerifying(true)

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: 'email',
      })

      if (error) {
        toast({
          variant: "destructive",
          title: "Código inválido",
          description: error.message,
        })
        return
      }

      toast({
        variant: "success",
        title: "¡Email confirmado!",
        description: "Tu cuenta ha sido verificada correctamente",
      })

      // Redirect to profile setup
      router.push("/profile/configurar")
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Ha ocurrido un error. Por favor, inténtalo de nuevo.",
      })
    } finally {
      setIsVerifying(false)
    }
  }

  const handleResend = async () => {
    if (!email) return

    setIsResending(true)

    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      })

      if (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: error.message,
        })
        return
      }

      toast({
        variant: "success",
        title: "Código reenviado",
        description: "Revisa tu email",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo reenviar el código",
      })
    } finally {
      setIsResending(false)
    }
  }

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
            <Mail className="h-8 w-8 text-primary" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Confirma tu email</h1>
            <p className="text-muted-foreground">
              Hemos enviado un código de 6 dígitos a {email || "tu correo"}
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="code">Código de verificación</Label>
              <Input
                id="code"
                type="text"
                placeholder="000000"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                disabled={isVerifying}
                className="text-center text-2xl tracking-widest"
                autoFocus
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isVerifying || code.length !== 6}
            >
              {isVerifying ? (
                <div className="flex items-center gap-2">
                  <Spinner size="sm" />
                  <span>Verificando...</span>
                </div>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Confirmar Email
                </>
              )}
            </Button>
          </form>

          <div className="text-sm text-muted-foreground">
            ¿No recibiste el código?{" "}
            <button
              onClick={handleResend}
              disabled={isResending}
              className="text-primary hover:underline font-medium"
            >
              {isResending ? "Reenviando..." : "Reenviar código"}
            </button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          <Link href="/auth/login" className="text-primary hover:underline">
            Volver al inicio de sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
