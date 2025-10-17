"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { Navbar } from "@/components/shared/Navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Plus, X, Briefcase, ArrowLeft } from "lucide-react"
import Link from "next/link"

const opportunitySchema = z.object({
  title: z.string().min(5, "El título debe tener al menos 5 caracteres"),
  type: z.enum(["internship", "part-time", "entry-level"]),
  location: z.string().min(2, "La ubicación es requerida"),
  locationType: z.enum(["remote", "onsite", "hybrid"]),
  description: z.string().min(100, "La descripción debe tener al menos 100 caracteres"),
  requirements: z.array(z.object({ value: z.string().min(1) })).min(1),
  responsibilities: z.array(z.object({ value: z.string().min(1) })).optional(),
  salaryRange: z.string().optional(),
  duration: z.string().optional(),
  deadline: z.string().optional(),
})

type OpportunityFormData = z.infer<typeof opportunitySchema>

function PublishOpportunityPageContent() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<OpportunityFormData>({
    resolver: zodResolver(opportunitySchema),
    defaultValues: {
      requirements: [{ value: "" }],
      responsibilities: [{ value: "" }],
    },
  })

  const { fields: requirementFields, append: appendRequirement, remove: removeRequirement } =
    useFieldArray({
      control,
      name: "requirements",
    })

  const { fields: responsibilityFields, append: appendResponsibility, remove: removeResponsibility } =
    useFieldArray({
      control,
      name: "responsibilities",
    })

  const onSubmit = async (data: OpportunityFormData) => {
    setIsSubmitting(true)

    try {
      const { error } = await supabase.from("opportunities").insert({
        company_id: user?.id,
        title: data.title,
        type: data.type,
        location: data.location,
        location_type: data.locationType,
        description: data.description,
        requirements: data.requirements.map((r) => r.value).filter((v) => v),
        responsibilities: data.responsibilities?.map((r) => r.value).filter((v) => v) || [],
        salary_range: data.salaryRange || null,
        duration: data.duration || null,
        deadline: data.deadline || null,
        status: "active",
      } as never)

      if (error) throw error

      toast({
        variant: "success",
        title: "¡Oportunidad publicada!",
        description: "Tu oportunidad ha sido publicada exitosamente",
      })

      router.push("/dashboard/company/opportunities")
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "No se pudo publicar la oportunidad",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/dashboard/company">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al dashboard
          </Link>
        </Button>

        <div className="flex items-center space-x-4 mb-8">
          <div className="h-16 w-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Briefcase className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Publicar Oportunidad</h1>
            <p className="text-gray-600">Encuentra al candidato ideal para tu empresa</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Información Básica</CardTitle>
              <CardDescription>Detalles principales de la oportunidad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Título de la Posición *</Label>
                <Input
                  id="title"
                  placeholder="Ej: Desarrollador Frontend Junior"
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Tipo de Oportunidad *</Label>
                  <select
                    id="type"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    {...register("type")}
                  >
                    <option value="">Selecciona un tipo</option>
                    <option value="internship">Prácticas</option>
                    <option value="part-time">Tiempo Parcial</option>
                    <option value="entry-level">Nivel de Entrada</option>
                  </select>
                  {errors.type && (
                    <p className="text-sm text-destructive mt-1">{errors.type.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="locationType">Modalidad *</Label>
                  <select
                    id="locationType"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    {...register("locationType")}
                  >
                    <option value="">Selecciona modalidad</option>
                    <option value="remote">Remoto</option>
                    <option value="hybrid">Híbrido</option>
                    <option value="onsite">Presencial</option>
                  </select>
                  {errors.locationType && (
                    <p className="text-sm text-destructive mt-1">{errors.locationType.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="location">Ubicación *</Label>
                <Input
                  id="location"
                  placeholder="Madrid, España"
                  {...register("location")}
                />
                {errors.location && (
                  <p className="text-sm text-destructive mt-1">{errors.location.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="salaryRange">Rango Salarial (Opcional)</Label>
                  <Input
                    id="salaryRange"
                    placeholder="Ej: 18.000€ - 24.000€/año"
                    {...register("salaryRange")}
                  />
                </div>

                <div>
                  <Label htmlFor="duration">Duración (Opcional)</Label>
                  <Input
                    id="duration"
                    placeholder="Ej: 6 meses"
                    {...register("duration")}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="deadline">Fecha Límite de Aplicación (Opcional)</Label>
                <Input
                  id="deadline"
                  type="date"
                  {...register("deadline")}
                />
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Descripción</CardTitle>
              <CardDescription>Describe la oportunidad en detalle</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Describe la posición, el equipo, proyectos en los que trabajará el candidato, cultura de la empresa, etc."
                rows={8}
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm text-destructive mt-1">{errors.description.message}</p>
              )}
              <p className="text-sm text-gray-500 mt-2">
                Mínimo 100 caracteres. Actual: {watch("description")?.length || 0}
              </p>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requisitos *</CardTitle>
              <CardDescription>¿Qué debe tener el candidato ideal?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {requirementFields.map((field, index) => (
                <div key={field.id} className="flex gap-2">
                  <Input
                    placeholder="Ej: Conocimientos en React y TypeScript"
                    {...register(`requirements.${index}.value` as const)}
                  />
                  {requirementFields.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeRequirement(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendRequirement({ value: "" })}
              >
                <Plus className="h-4 w-4 mr-2" />
                Añadir requisito
              </Button>
              {errors.requirements && (
                <p className="text-sm text-destructive">{errors.requirements.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>Responsabilidades (Opcional)</CardTitle>
              <CardDescription>¿Qué hará el candidato en el día a día?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {responsibilityFields.map((field, index) => (
                <div key={field.id} className="flex gap-2">
                  <Input
                    placeholder="Ej: Desarrollar nuevas funcionalidades"
                    {...register(`responsibilities.${index}.value` as const)}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeResponsibility(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendResponsibility({ value: "" })}
              >
                <Plus className="h-4 w-4 mr-2" />
                Añadir responsabilidad
              </Button>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Publicando..." : "Publicar Oportunidad"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function PublishOpportunityPage() {
  return (
    <ProtectedRoute requireRole="company">
      <PublishOpportunityPageContent />
    </ProtectedRoute>
  )
}
