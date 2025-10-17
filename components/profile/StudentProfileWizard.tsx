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
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Briefcase, Upload, ArrowRight, ArrowLeft, Check, X } from "lucide-react"

const SPANISH_CITIES = [
  "Madrid", "Barcelona", "Valencia", "Sevilla", "Zaragoza", "Málaga",
  "Murcia", "Palma", "Las Palmas", "Bilbao", "Alicante", "Córdoba",
  "Valladolid", "Vigo", "Gijón", "Hospitalet", "A Coruña", "Granada",
  "Vitoria", "Elche", "Oviedo", "Badalona", "Cartagena", "Terrassa"
]

const stepSchema = [
  // Step 1: Basic Info
  z.object({
    university: z.string().min(2, "La universidad es requerida"),
    degree: z.string().min(2, "La carrera es requerida"),
    graduationYear: z.string().min(4, "El año de graduación es requerido"),
    location: z.string().min(2, "La ubicación es requerida"),
  }),
  // Step 2: About You
  z.object({
    bio: z.string().min(50, "La biografía debe tener al menos 50 caracteres").max(500),
  }),
  // Step 3: Skills & Links
  z.object({
    skills: z.string().min(3, "Añade al menos una habilidad"),
    githubUrl: z.string().url("URL inválida").optional().or(z.literal("")),
    linkedinUrl: z.string().url("URL inválida").optional().or(z.literal("")),
    portfolioUrl: z.string().url("URL inválida").optional().or(z.literal("")),
  }),
]

export function StudentProfileWizard() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [skillInput, setSkillInput] = useState("")
  const [skills, setSkills] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm({
    mode: "onChange",
  })

  const totalSteps = 4 // Including CV upload step
  const progress = ((currentStep + 1) / totalSteps) * 100

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      const newSkills = [...skills, skillInput.trim()]
      setSkills(newSkills)
      setValue("skills", newSkills.join(","))
      setSkillInput("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    const newSkills = skills.filter((s) => s !== skillToRemove)
    setSkills(newSkills)
    setValue("skills", newSkills.join(","))
  }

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
          allData.university?.trim() &&
          allData.degree?.trim() &&
          allData.graduationYear &&
          allData.location
        )
      case 1:
        return !!(allData.bio?.trim() && allData.bio.length >= 50)
      case 2:
        return skills.length > 0
      case 3:
        return true // CV is optional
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
      // 1. Upload CV if exists
      let cvUrl = null
      if (cvFile) {
        console.log('Uploading CV file...')
        const fileExt = cvFile.name.split(".").pop()
        const fileName = `${user?.id}-${Date.now()}.${fileExt}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from("cvs")
          .upload(fileName, cvFile)

        if (uploadError) {
          console.error('CV upload error:', uploadError)
          throw new Error(`Error al subir el CV: ${uploadError.message}`)
        }

        const { data: publicUrlData } = supabase.storage
          .from("cvs")
          .getPublicUrl(fileName)

        cvUrl = publicUrlData.publicUrl
        console.log('CV uploaded successfully:', cvUrl)
      }

      // 2. Combine all form data
      const allData = watch()

      // 3. Update student profile
      if (!user?.id) throw new Error("Usuario no autenticado")

      const profileData = {
        user_id: user.id,
        university: allData.university,
        degree: allData.degree,
        graduation_year: parseInt(allData.graduationYear),
        location: allData.location,
        bio: allData.bio,
        skills,
        github_url: allData.githubUrl || null,
        linkedin_url: allData.linkedinUrl || null,
        portfolio_url: allData.portfolioUrl || null,
        cv_url: cvUrl,
      }

      console.log('Upserting student profile...', profileData)

      // Use UPSERT to create or update the profile
      const { data: upsertResult, error: profileError } = await supabase
        .from("student_profiles")
        .upsert(profileData as never, {
          onConflict: 'user_id',
          ignoreDuplicates: false
        })
        .select()

      console.log('Profile upsert result:', { upsertResult, profileError })

      if (profileError) {
        console.error('Profile upsert error:', profileError)
        throw new Error(`Error al guardar el perfil: ${profileError.message}`)
      }

      console.log('Profile saved successfully!')

      toast({
        variant: "success",
        title: "¡Perfil completado!",
        description: "Tu perfil ha sido configurado exitosamente",
      })

      // Small delay to ensure data is persisted
      setTimeout(() => {
        router.push("/dashboard")
      }, 500)
    } catch (error: any) {
      console.error('Form submission error:', error)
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
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Educación</h2>
                <p className="text-gray-600">Cuéntanos sobre tus estudios</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="university">Universidad *</Label>
                <Input
                  id="university"
                  placeholder="Universidad Complutense de Madrid"
                  {...register("university")}
                />
                {errors.university && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.university.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="degree">Carrera / Grado *</Label>
                <Input
                  id="degree"
                  placeholder="Ingeniería Informática"
                  {...register("degree")}
                />
                {errors.degree && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.degree.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="graduationYear">Año de Graduación *</Label>
                <Input
                  id="graduationYear"
                  type="number"
                  placeholder="2025"
                  {...register("graduationYear")}
                />
                {errors.graduationYear && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.graduationYear.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="location">Ubicación *</Label>
                <select
                  id="location"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  {...register("location")}
                >
                  <option value="">Selecciona una ciudad</option>
                  {SPANISH_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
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
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Sobre ti</h2>
                <p className="text-gray-600">Preséntate a las empresas</p>
              </div>
            </div>

            <div>
              <Label htmlFor="bio">Biografía *</Label>
              <Textarea
                id="bio"
                placeholder="Cuéntanos quién eres, qué te apasiona y qué buscas en tu carrera profesional..."
                rows={6}
                maxLength={500}
                {...register("bio")}
              />
              <div className="flex justify-between mt-1">
                {errors.bio && (
                  <p className="text-sm text-destructive">{errors.bio.message as string}</p>
                )}
                <p className="text-sm text-gray-500 ml-auto">
                  {watch("bio")?.length || 0}/500
                </p>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                💡 Incluye tus intereses, experiencias relevantes y objetivos profesionales
              </p>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Habilidades y Enlaces</h2>
              <p className="text-gray-600">Destaca tus habilidades y comparte tu trabajo</p>
            </div>

            <div>
              <Label htmlFor="skills">Habilidades *</Label>
              <div className="flex gap-2 mb-3">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addSkill()
                    }
                  }}
                  placeholder="Ej: JavaScript, React, Python..."
                />
                <Button type="button" onClick={addSkill} size="sm">
                  Añadir
                </Button>
              </div>
              <input type="hidden" {...register("skills")} value={skills.join(",")} />

              {skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="pl-3 pr-1">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              {errors.skills && (
                <p className="text-sm text-destructive">{errors.skills.message as string}</p>
              )}
            </div>

            <div className="space-y-4 pt-4 border-t">
              <p className="text-sm font-medium text-gray-700">Enlaces (Opcional)</p>

              <div>
                <Label htmlFor="githubUrl">GitHub</Label>
                <Input
                  id="githubUrl"
                  type="url"
                  placeholder="https://github.com/tuusuario"
                  {...register("githubUrl")}
                />
                {errors.githubUrl && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.githubUrl.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="linkedinUrl">LinkedIn</Label>
                <Input
                  id="linkedinUrl"
                  type="url"
                  placeholder="https://linkedin.com/in/tuusuario"
                  {...register("linkedinUrl")}
                />
                {errors.linkedinUrl && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.linkedinUrl.message as string}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="portfolioUrl">Portafolio / Web Personal</Label>
                <Input
                  id="portfolioUrl"
                  type="url"
                  placeholder="https://tuweb.com"
                  {...register("portfolioUrl")}
                />
                {errors.portfolioUrl && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.portfolioUrl.message as string}
                  </p>
                )}
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Curriculum Vitae</h2>
                <p className="text-gray-600">Sube tu CV para aplicar más rápido</p>
              </div>
            </div>

            <FileUpload
              accept={{ "application/pdf": [".pdf"] }}
              maxSize={5 * 1024 * 1024}
              onFileSelect={setCvFile}
              currentFile={cvFile}
              onRemove={() => setCvFile(null)}
              label="CV (PDF) - Opcional"
              helperText="PDF de máximo 5MB. Puedes subirlo más tarde si prefieres."
            />

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>💡 Consejo:</strong> Un CV actualizado aumenta tus posibilidades de ser
                contactado por empresas. Puedes añadirlo ahora o más tarde desde tu perfil.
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
                  <Button
                    type="submit"
                    disabled={isSubmitting || !isCurrentStepValid()}
                  >
                    Siguiente
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isSubmitting || !isCurrentStepValid()}
                  >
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
        {currentStep === 3 && (
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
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
