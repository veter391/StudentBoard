"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { useToast } from "@/components/ui/use-toast"
import Link from "next/link"

export function RegisterForm() {
  const { toast } = useToast()
  const [role, setRole] = useState<"student" | "company">("student")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [university, setUniversity] = useState("")
  const [degree, setDegree] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!firstName || !lastName || !email || !password) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Por favor completa todos los campos obligatorios",
      })
      return
    }

    setIsLoading(true)

    try {
      // Create auth user with metadata
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            role: role,
            university: role === "student" ? university : null,
            degree: role === "student" ? degree : null,
            company_name: role === "company" ? companyName : null,
          },
        },
      })

      if (authError) {
        toast({
          variant: "destructive",
          title: "Error de registro",
          description: authError.message,
        })
        setIsLoading(false)
        return
      }

      if (!authData.user) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "No se pudo crear la cuenta",
        })
        setIsLoading(false)
        return
      }

      // Create role-specific profile
      if (role === "student") {
        await supabase.from("student_profiles").insert({
          user_id: authData.user.id,
          university: university || null,
          degree: degree || null,
        } as never)
      } else if (role === "company") {
        await supabase.from("company_profiles").insert({
          user_id: authData.user.id,
          company_name: companyName || null,
        } as never)
      }

      toast({
        variant: "success",
        title: "¡Cuenta creada!",
        description: "Revisa tu email para confirmar tu cuenta",
      })

      // Redirect to confirmation
      window.location.href = `/auth/confirmar-email?email=${encodeURIComponent(email)}`
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Ha ocurrido un error inesperado",
      })
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Crear Cuenta</h1>
        <p className="text-muted-foreground">
          Únete a StudentBoard y conecta con tu futuro profesional
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        {/* Role Selection */}
        <div className="space-y-2">
          <Label>Tipo de cuenta</Label>
          <RadioGroup value={role} onValueChange={(value) => setRole(value as "student" | "company")}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="student" id="student" />
              <Label htmlFor="student" className="font-normal cursor-pointer">
                Estudiante
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="company" id="company" />
              <Label htmlFor="company" className="font-normal cursor-pointer">
                Empresa
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nombre</Label>
            <Input
              id="firstName"
              placeholder="Juan"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Apellidos</Label>
            <Input
              id="lastName"
              placeholder="García"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            required
            minLength={8}
          />
        </div>

        {/* Conditional Fields */}
        {role === "student" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="university">Universidad (opcional)</Label>
              <Input
                id="university"
                placeholder="Universidad Complutense de Madrid"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="degree">Carrera (opcional)</Label>
              <Input
                id="degree"
                placeholder="Ingeniería Informática"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </>
        )}

        {role === "company" && (
          <div className="space-y-2">
            <Label htmlFor="companyName">Nombre de la empresa (opcional)</Label>
            <Input
              id="companyName"
              placeholder="Mi Empresa S.L."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              disabled={isLoading}
            />
          </div>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <Spinner size="sm" />
              <span>Creando cuenta...</span>
            </div>
          ) : (
            "Crear Cuenta"
          )}
        </Button>
      </form>

      <div className="text-center text-sm space-y-2">
        <div>
          <span className="text-muted-foreground">¿Ya tienes una cuenta? </span>
          <Link href="/auth/login" className="text-primary hover:underline font-medium">
            Inicia sesión
          </Link>
        </div>
        <div className="text-xs text-muted-foreground">
          ¿Ya te registraste?{" "}
          <Link href="/auth/confirmar-email" className="text-primary hover:underline font-medium">
            Confirmar email
          </Link>
        </div>
      </div>
    </div>
  )
}
