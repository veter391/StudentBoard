"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { useToast } from "@/components/ui/use-toast"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Mail, CheckCircle } from "lucide-react"

const resetSchema = z.object({
  email: z.string().email("Email inválido"),
})

type ResetInput = z.infer<typeof resetSchema>

export default function PasswordRecoveryPage() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<ResetInput>({
    resolver: zodResolver(resetSchema),
  })

  const onSubmit = async (data: ResetInput) => {
    setIsLoading(true)

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })

      if (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: error.message,
        })
        return
      }

      setEmailSent(true)
      toast({
        variant: "success",
        title: "Email enviado",
        description: "Revisa tu bandeja de entrada para restablecer tu contraseña",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Ha ocurrido un error inesperado. Por favor, inténtalo de nuevo.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        {/* Back button */}
        <div className="absolute top-4 left-4 z-10">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/auth/login" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Volver</span>
            </Link>
          </Button>
        </div>

        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center">
            <Link href="/" className="inline-flex items-center justify-center gap-3 group">
              <Image
                src="/images/logo.jpg"
                alt="StudentBoard"
                width={120}
                height={40}
                className="transition-transform group-hover:scale-105"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                StudentBoard
              </span>
            </Link>
          </div>

          {!emailSent ? (
            <>
              {/* Header */}
              <div className="space-y-2 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold">Recuperar Contraseña</h1>
                <p className="text-muted-foreground">
                  Introduce tu email y te enviaremos un enlace para restablecer tu contraseña
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    disabled={isLoading}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <Spinner size="sm" />
                      <span>Enviando...</span>
                    </div>
                  ) : (
                    "Enviar Enlace de Recuperación"
                  )}
                </Button>
              </form>

              <div className="text-center text-sm">
                <span className="text-muted-foreground">¿Recordaste tu contraseña? </span>
                <Link href="/auth/login" className="text-primary hover:underline font-medium">
                  Inicia sesión
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Email Enviado</h2>
                <p className="text-muted-foreground">
                  Hemos enviado un enlace de recuperación a <strong>{getValues("email")}</strong>
                </p>
                <p className="text-sm text-muted-foreground">
                  Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
                </p>
              </div>

              <div className="pt-4 space-y-3">
                <Button asChild className="w-full">
                  <Link href="/auth/login">
                    Volver al inicio de sesión
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setEmailSent(false)
                  }}
                >
                  Enviar a otro email
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right side - Visual */}
      <div className="hidden md:flex flex-1 bg-gradient-to-br from-primary via-secondary to-accent p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 flex flex-col justify-center max-w-md">
          <h2 className="text-4xl font-bold mb-6">
            No te preocupes, pasa a los mejores
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Recupera el acceso a tu cuenta en minutos y sigue explorando miles de oportunidades profesionales.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
              <span>Proceso seguro y rápido</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
              <span>Enlace válido por 24 horas</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
              <span>Protección total de tus datos</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
