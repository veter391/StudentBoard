"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { FileUpload } from "@/components/ui/file-upload"
import { useToast } from "@/components/ui/use-toast"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, FileText, Upload, ArrowRight, ArrowLeft, Check } from "lucide-react"

const INDUSTRIES = [
  "Tecnología", "Finanzas", "Salud", "Educación", "Retail", "Manufactura",
  "Consultoría", "Marketing", "Legal", "Construcción", "Energía", "Agricultura",
  "Transporte", "Telecomunicaciones", "Medios", "Turismo", "Otro"
]

const COMPANY_SIZES = [
  "1-10 empleados",
  "11-50 empleados",
  "51-200 empleados",
  "201-500 empleados",
  "501-1000 empleados",
  "1000+ empleados"
]

const stepSchema = [
  // Step 1: Company basics
  z.object({
    companyName: z.string().min(2, "El nombre de la empresa es requerido"),
    industry: z.string().min(1, "La industria es requerida"),
    companySize: z.string().min(1, "El tamaño de la empresa es requerido"),
    location: z.string().min(2, "La ubicación es requerida"),
  }),
  // Step 2: About company
  z.object({
    description: z.string().min(100, "La descripción debe tener al menos 100 caracteres").max(2000),
    website: z.string().url("URL inválida").optional().or(z.literal("")),
    foundedYear: z.string().optional(),
  }),
]

export function CompanyProfileWizard() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [logoFile, setLogoFile] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    trigger,
  } = useForm({
    mode: "onChange",
  })

  const totalSteps = 3 // Including logo upload step
  const progress = ((currentStep + 1) / totalSteps) * 100

  const handleNext = async () => {
    const isValid = await trigger()
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1))
    }
  }

  // Check if current step is valid
  const isCurrentStepValid = () => {
    const allData = watch()

    switch (currentStep) {
      case 0:
        return !!(
          allData.companyName?.trim() &&
          allData.industry &&
          allData.companySize &&
          allData.location?.trim()
        )
      case 1:
        return !!(allData.description?.trim() && allData.description.length >= 100)
      case 2:
        return true // Logo is optional
      default:
        return false
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  const onSubmit = async (data: any) => {
    if (currentStep < totalSteps - 1) {
      handleNext()
      return
    }

    // Final submission
    setIsSubmitting(true)

    try {
      // 1. Upload logo if exists
      let logoUrl = null
      if (logoFile) {
        const fileExt = logoFile.name.split(".").pop()
        const fileName = `${user?.id}-${Date.now()}.${fileExt}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("logos")
          .upload(fileName, logoFile)

        if (uploadError) {
          throw new Error("Error al subir el logo")
        }

        const { data: publicUrlData } = supabase.storage
          .from("logos")
          .getPublicUrl(fileName)

        logoUrl = publicUrlData.publicUrl
      }

      // 2. Combine all form data
      const allData = watch()

      // 3. Update company profile
      if (!user?.id) throw new Error("Usuario no autenticado")

      const { error: profileError } = await supabase
        .from("company_profiles")
        .update({
          company_name: allData.companyName,
          industry: allData.industry,
          company_size: allData.companySize,
          location: allData.location,
          description: allData.description,
          website: allData.website || null,
          founded_year: allData.foundedYear ? parseInt(allData.foundedYear) : null,
          logo_url: logoUrl,
        } as never)
        .eq("user_id", user.id)

      if (profileError) {
        throw new Error("Error al guardar el perfil")
      }

      toast({
        variant: "success",
        title: "¡Perfil completado!",
        description: "El perfil de tu empresa ha sido configurado exitosamente",
      })

      router.push("/dashboard/company")
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Ha ocurrido un error inesperado",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Información de la Empresa</h2>
                <p className="text-gray-600">Datos básicos de tu compañía</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="companyName">Nombre de la Empresa *</Label>
                <Input
                  id="companyName"
                  placeholder="Mi Empresa S.L."
                  {...register("companyName")}
                />
                {errors.companyName && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.companyName.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="industry">Industria *</Label>
                <select
                  id="industry"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  {...register("industry")}
                >
                  <option value="">Selecciona una industria</option>
                  {INDUSTRIES.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
                {errors.industry && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.industry.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="companySize">Tamaño de la Empresa *</Label>
                <select
                  id="companySize"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  {...register("companySize")}
                >
                  <option value="">Selecciona el tamaño</option>
                  {COMPANY_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                {errors.companySize && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.companySize.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="location">Ubicación (Sede Principal) *</Label>
                <Input
                  id="location"
                  placeholder="Madrid, España"
                  {...register("location")}
                />
                {errors.location && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.location.message as string}
                  </p>
                )}
              </div>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Sobre la Empresa</h2>
                <p className="text-gray-600">Presenta tu compañía a los estudiantes</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="description">Descripción de la Empresa *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe tu empresa, cultura, misión y lo que hacen. ¿Qué hace única a tu empresa?"
                  rows={8}
                  maxLength={2000}
                  {...register("description")}
                />
                <div className="flex justify-between mt-1">
                  {errors.description && (
                    <p className="text-sm text-destructive">
                      {errors.description.message as string}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 ml-auto">
                    {watch("description")?.length || 0}/2000
                  </p>
                </div>
              </div>

              <div>
                <Label htmlFor="website">Sitio Web</Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://tuempresa.com"
                  {...register("website")}
                />
                {errors.website && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.website.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="foundedYear">Año de Fundación (Opcional)</Label>
                <Input
                  id="foundedYear"
                  type="number"
                  placeholder="2015"
                  {...register("foundedYear")}
                />
                {errors.foundedYear && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.foundedYear.message as string}
                  </p>
                )}
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Logo de la Empresa</h2>
                <p className="text-gray-600">Añade el logo de tu empresa</p>
              </div>
            </div>

            <FileUpload
              accept={{ "image/*": [".png", ".jpg", ".jpeg", ".svg"] }}
              maxSize={2 * 1024 * 1024}
              onFileSelect={setLogoFile}
              currentFile={logoFile}
              onRemove={() => setLogoFile(null)}
              label="Logo (PNG, JPG, SVG) - Opcional"
              helperText="Imagen de máximo 2MB. Recomendamos un formato cuadrado."
            />

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>💡 Consejo:</strong> Un logo profesional aumenta la credibilidad de tu
                empresa y atrae más candidatos. Puedes añadirlo más tarde si prefieres.
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Paso {currentStep + 1} de {totalSteps}
            </span>
            <span className="text-sm text-gray-600">{Math.round(progress)}% completado</span>
          </div>
          <Progress value={progress} />
        </div>

        {/* Main Card */}
        <Card>
          <CardContent className="pt-8">
            <form onSubmit={handleSubmit(onSubmit)}>
              {renderStep()}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 0 || isSubmitting}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Atrás
                </Button>

                {currentStep < totalSteps - 1 ? (
                  <Button type="submit" disabled={isSubmitting || !isCurrentStepValid()}>
                    Siguiente
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button type="submit" disabled={isSubmitting || !isCurrentStepValid()}>
                    {isSubmitting ? (
                      "Guardando..."
                    ) : (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Completar Perfil
                      </>
                    )}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Skip Option */}
        {currentStep === 2 && (
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => router.push("/dashboard/company")}
              className="text-sm text-gray-600 hover:text-gray-900 underline"
            >
              Completar más tarde
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
