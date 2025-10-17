"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { supabase } from "@/lib/supabase/client"
import { registerSchema, type RegisterInput } from "@/lib/validations/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { useToast } from "@/components/ui/use-toast"
import Link from "next/link"

export function RegisterForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "student",
    },
  })

  const selectedRole = watch("role")

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true)

    try {
      // 1. Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            first_name: data.firstName,
            last_name: data.lastName,
            role: data.role,
          },
        },
      })

      if (authError) {
        toast({
          variant: "destructive",
          title: "Error de registro",
          description: authError.message,
        })
        return
      }

      if (!authData.user) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "No se pudo crear la cuenta. Por favor, inténtalo de nuevo.",
        })
        return
      }

      // 2. Create user profile in database
      const { error: profileError } = await supabase.from("users").insert({
        id: authData.user.id,
        email: data.email,
        role: data.role,
        first_name: data.firstName,
        last_name: data.lastName,
      } as never)

      if (profileError) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Error al crear el perfil de usuario",
        })
        return
      }

      // 3. Create role-specific profile
      if (data.role === "student") {
        const { error: studentError } = await supabase.from("student_profiles").insert({
          user_id: authData.user.id,
          university: data.university || null,
          degree: data.degree || null,
        } as never)

        if (studentError) {
          console.error("Error creating student profile:", studentError)
        }
      } else if (data.role === "company") {
        const { error: companyError } = await supabase.from("company_profiles").insert({
          user_id: authData.user.id,
          company_name: data.companyName || null,
        } as never)

        if (companyError) {
          console.error("Error creating company profile:", companyError)
        }
      }

      toast({
        variant: "success",
        title: "¡Cuenta creada!",
        description: "Revisa tu email para confirmar tu cuenta con el código",
      })

      // Redirect to email confirmation with code
      router.push(`/auth/confirmar-email?email=${encodeURIComponent(data.email)}`)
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
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Crear Cuenta</h1>
        <p className="text-muted-foreground">
          Únete a StudentBoard y conecta con tu futuro profesional
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Role Selection */}
        <div className="space-y-2">
          <Label>Tipo de cuenta</Label>
          <RadioGroup
            value={selectedRole}
            onValueChange={(value) => setValue("role", value as "student" | "company")}
            disabled={isLoading}
          >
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
          {errors.role && (
            <p className="text-sm text-destructive">{errors.role.message}</p>
          )}
        </div>

        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nombre</Label>
            <Input
              id="firstName"
              placeholder="Juan"
              disabled={isLoading}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-sm text-destructive">{errors.firstName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Apellidos</Label>
            <Input
              id="lastName"
              placeholder="García"
              disabled={isLoading}
              {...register("lastName")}
            />
            {errors.lastName && (
              <p className="text-sm text-destructive">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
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

        {/* Password */}
        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            disabled={isLoading}
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        {/* Conditional Fields */}
        {selectedRole === "student" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="university">Universidad (opcional)</Label>
              <Input
                id="university"
                placeholder="Universidad Complutense de Madrid"
                disabled={isLoading}
                {...register("university")}
              />
              {errors.university && (
                <p className="text-sm text-destructive">{errors.university.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="degree">Carrera (opcional)</Label>
              <Input
                id="degree"
                placeholder="Ingeniería Informática"
                disabled={isLoading}
                {...register("degree")}
              />
              {errors.degree && (
                <p className="text-sm text-destructive">{errors.degree.message}</p>
              )}
            </div>
          </>
        )}

        {selectedRole === "company" && (
          <div className="space-y-2">
            <Label htmlFor="companyName">Nombre de la empresa (opcional)</Label>
            <Input
              id="companyName"
              placeholder="Mi Empresa S.L."
              disabled={isLoading}
              {...register("companyName")}
            />
            {errors.companyName && (
              <p className="text-sm text-destructive">{errors.companyName.message}</p>
            )}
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

      <div className="text-center text-sm">
        <span className="text-muted-foreground">¿Ya tienes una cuenta? </span>
        <Link href="/auth/login" className="text-primary hover:underline font-medium">
          Inicia sesión
        </Link>
      </div>
    </div>
  )
}
