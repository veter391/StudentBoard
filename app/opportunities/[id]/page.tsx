"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import { useToast } from "@/components/ui/use-toast"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import {
  Building2, MapPin, Clock, Briefcase, Calendar, ExternalLink,
  CheckCircle, Share2, Bookmark, BookmarkCheck, ArrowLeft
} from "lucide-react"
import { formatDistanceToNow, format } from "date-fns"
import { es } from "date-fns/locale"
import Link from "next/link"
import Image from "next/image"

export default function OpportunityDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [opportunity, setOpportunity] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaved, setIsSaved] = useState(false)
  const [hasApplied, setHasApplied] = useState(false)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [coverLetter, setCoverLetter] = useState("")
  const [isApplying, setIsApplying] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchOpportunity()
      if (user) {
        checkIfSaved()
        checkIfApplied()
      }
    }
  }, [params.id, user])

  const fetchOpportunity = async () => {
    if (!params.id) return

    try {
      const { data: oppData, error: oppError } = await supabase
        .from("opportunities")
        .select("*")
        .eq("id", params.id as string)
        .single()

      if (oppError) throw oppError

      const oppDataAny = oppData as any

      // Fetch company profile
      if (oppDataAny?.company_id) {
        const { data: companyData, error: companyError } = await supabase
          .from("company_profiles")
          .select("*")
          .eq("user_id", oppDataAny.company_id)
          .single()

        if (!companyError && companyData) {
          oppDataAny.company_profiles = companyData
        }
      }

      setOpportunity(oppDataAny)
    } catch (error) {
      console.error("Error fetching opportunity:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo cargar la oportunidad",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const checkIfSaved = async () => {
    if (!user || !params.id) return

    try {
      const { data, error } = await supabase
        .from("saved_opportunities")
        .select("id")
        .eq("student_id", user.id)
        .eq("opportunity_id", params.id as string)
        .single()

      if (data) setIsSaved(true)
    } catch (error) {
      // Not saved
    }
  }

  const checkIfApplied = async () => {
    if (!user || !params.id) return

    try {
      const { data, error } = await supabase
        .from("applications")
        .select("id")
        .eq("student_id", user.id)
        .eq("opportunity_id", params.id as string)
        .single()

      if (data) setHasApplied(true)
    } catch (error) {
      // Not applied
    }
  }

  const handleSaveToggle = async () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Inicia sesión",
        description: "Debes iniciar sesión para guardar oportunidades",
      })
      return
    }

    if (!params.id) return

    try {
      if (isSaved) {
        await supabase
          .from("saved_opportunities")
          .delete()
          .eq("student_id", user.id)
          .eq("opportunity_id", params.id as string)

        setIsSaved(false)
        toast({ title: "Oportunidad eliminada de guardados" })
      } else {
        await supabase.from("saved_opportunities").insert({
          student_id: user.id,
          opportunity_id: params.id as string,
        } as never)

        setIsSaved(true)
        toast({ variant: "success", title: "Oportunidad guardada" })
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo actualizar",
      })
    }
  }

  const handleApply = async () => {
    if (!user) {
      router.push("/auth/login")
      return
    }

    if (user.role !== "student") {
      toast({
        variant: "destructive",
        title: "Solo estudiantes",
        description: "Solo los estudiantes pueden aplicar a oportunidades",
      })
      return
    }

    if (!params.id) return

    setIsApplying(true)

    try {
      const { error } = await supabase.from("applications").insert({
        student_id: user.id,
        opportunity_id: params.id as string,
        cover_letter: coverLetter || null,
        status: "submitted",
      } as never)

      if (error) {
        console.error("Application error:", error)
        if (error.code === "23505") {
          toast({
            variant: "destructive",
            title: "Ya aplicaste",
            description: "Ya has aplicado a esta oportunidad",
          })
        } else {
          toast({
            variant: "destructive",
            title: "Error al aplicar",
            description: error.message || "No se pudo enviar la aplicación",
          })
        }
        setIsApplying(false)
        return
      }

      setHasApplied(true)
      setShowApplyModal(false)
      toast({
        variant: "success",
        title: "¡Aplicación enviada!",
        description: "Tu aplicación ha sido enviada exitosamente",
      })
    } catch (error) {
      console.error("Unexpected error:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo enviar la aplicación",
      })
    } finally {
      setIsApplying(false)
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: opportunity.title,
        text: `Mira esta oportunidad: ${opportunity.title}`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast({ title: "Enlace copiado", description: "El enlace ha sido copiado al portapapeles" })
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <Spinner size="lg" />
            <p className="text-gray-600">Cargando oportunidad...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!opportunity) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Oportunidad no encontrada</h2>
            <p className="text-gray-600 mb-4">Esta oportunidad no existe o ha sido eliminada</p>
            <Button asChild>
              <Link href="/opportunities">Ver todas las oportunidades</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const typeLabels: any = {
    internship: "Prácticas",
    "part-time": "Tiempo Parcial",
    "entry-level": "Nivel de Entrada",
  }

  const locationTypeLabels: any = {
    remote: "Remoto",
    onsite: "Presencial",
    hybrid: "Híbrido",
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/opportunities">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a oportunidades
          </Link>
        </Button>

        {/* Header Card */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start space-x-4 flex-1">
                {opportunity.company_profiles?.logo_url ? (
                  <div className="h-16 w-16 rounded-lg overflow-hidden border bg-white flex-shrink-0">
                    <Image
                      src={opportunity.company_profiles.logo_url}
                      alt={opportunity.company_profiles.company_name}
                      width={64}
                      height={64}
                      className="h-full w-full object-contain p-2"
                    />
                  </div>
                ) : (
                  <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                )}

                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">{opportunity.title}</h1>
                  <p className="text-lg text-gray-600 flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    {opportunity.company_profiles?.company_name || "Empresa Confidencial"}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      <Briefcase className="h-3 w-3 mr-1" />
                      {typeLabels[opportunity.type]}
                    </Badge>
                    <Badge variant="outline">
                      <MapPin className="h-3 w-3 mr-1" />
                      {locationTypeLabels[opportunity.location_type]}
                    </Badge>
                    <Badge variant="outline">
                      <MapPin className="h-3 w-3 mr-1" />
                      {opportunity.location}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handleSaveToggle}>
                  {isSaved ? (
                    <BookmarkCheck className="h-4 w-4 text-primary fill-primary" />
                  ) : (
                    <Bookmark className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Meta Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>
                  Publicado{" "}
                  {formatDistanceToNow(new Date(opportunity.created_at), {
                    addSuffix: true,
                    locale: es,
                  })}
                </span>
              </div>
              {opportunity.deadline && (
                <div className="flex items-center gap-2 text-sm text-orange-600">
                  <Calendar className="h-4 w-4" />
                  <span>Cierra: {format(new Date(opportunity.deadline), "d 'de' MMMM, yyyy", { locale: es })}</span>
                </div>
              )}
              {opportunity.salary_range && (
                <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                  <span>💰 {opportunity.salary_range}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Descripción</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <p className="whitespace-pre-wrap text-gray-700">{opportunity.description}</p>
              </CardContent>
            </Card>

            {opportunity.requirements && (
              <Card>
                <CardHeader>
                  <CardTitle>Requisitos</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {(typeof opportunity.requirements === 'string'
                      ? opportunity.requirements.split('\n')
                      : opportunity.requirements
                    ).map((req: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {opportunity.responsibilities && (
              <Card>
                <CardHeader>
                  <CardTitle>Responsabilidades</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {(typeof opportunity.responsibilities === 'string'
                      ? opportunity.responsibilities.split('\n')
                      : opportunity.responsibilities
                    ).map((resp: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary font-bold">•</span>
                        <span className="text-gray-700">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card className="sticky top-4">
              <CardContent className="pt-6">
                {hasApplied ? (
                  <div className="text-center py-4">
                    <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <p className="font-semibold text-green-600 mb-2">Ya aplicaste</p>
                    <p className="text-sm text-gray-600">
                      Puedes ver el estado de tu aplicación en tu dashboard
                    </p>
                    <Button variant="outline" asChild className="w-full mt-4">
                      <Link href="/applications">Ver mis aplicaciones</Link>
                    </Button>
                  </div>
                ) : (
                  <>
                    <Button
                      onClick={() => setShowApplyModal(true)}
                      className="w-full mb-4"
                      size="lg"
                    >
                      Aplicar ahora
                    </Button>
                    <p className="text-xs text-center text-gray-500">
                      Aplicar es gratis y solo toma un momento
                    </p>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Company Card */}
            {opportunity.company_profiles && (
              <Card>
                <CardHeader>
                  <CardTitle>Sobre la empresa</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">
                      {opportunity.company_profiles.company_name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {opportunity.company_profiles.description?.substring(0, 150)}...
                    </p>
                  </div>

                  {opportunity.company_profiles.website && (
                    <Button variant="outline" size="sm" asChild className="w-full">
                      <a
                        href={opportunity.company_profiles.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visitar sitio web
                      </a>
                    </Button>
                  )}

                  <div className="text-sm text-gray-600 space-y-1">
                    {opportunity.company_profiles.industry && (
                      <p>
                        <strong>Industria:</strong> {opportunity.company_profiles.industry}
                      </p>
                    )}
                    {opportunity.company_profiles.company_size && (
                      <p>
                        <strong>Tamaño:</strong> {opportunity.company_profiles.company_size}
                      </p>
                    )}
                    {opportunity.company_profiles.location && (
                      <p>
                        <strong>Ubicación:</strong> {opportunity.company_profiles.location}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Dialog open={showApplyModal} onOpenChange={setShowApplyModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Aplicar a {opportunity.title}</DialogTitle>
            <DialogDescription>
              Tu perfil será enviado a la empresa. Opcionalmente, puedes incluir una carta de presentación.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="coverLetter">Carta de Presentación (Opcional)</Label>
              <Textarea
                id="coverLetter"
                placeholder="Explica por qué eres el candidato ideal para esta posición..."
                rows={8}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                maxLength={1000}
              />
              <p className="text-sm text-gray-500 mt-1">{coverLetter.length}/1000 caracteres</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>✓ Tu perfil incluye:</strong> Datos personales, educación, habilidades y CV (si lo has subido)
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowApplyModal(false)} disabled={isApplying}>
              Cancelar
            </Button>
            <Button onClick={handleApply} disabled={isApplying}>
              {isApplying ? (
                <>
                  <Spinner size="sm" className="mr-2" />
                  Enviando...
                </>
              ) : (
                "Enviar Aplicación"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
