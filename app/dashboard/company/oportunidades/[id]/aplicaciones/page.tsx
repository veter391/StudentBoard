"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { Navbar } from "@/components/shared/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import {
  Users, ArrowLeft, Search, Download, Mail,
  CheckCircle, XCircle, Eye, GraduationCap, Link as LinkIcon
} from "lucide-react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const statusConfig: any = {
  submitted: { label: "Enviada", color: "bg-blue-100 text-blue-700" },
  reviewed: { label: "Revisada", color: "bg-purple-100 text-purple-700" },
  accepted: { label: "Aceptada", color: "bg-green-100 text-green-700" },
  rejected: { label: "Rechazada", color: "bg-red-100 text-red-700" },
}

function ViewApplicantsContent() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [opportunity, setOpportunity] = useState<any>(null)
  const [applications, setApplications] = useState<any[]>([])
  const [filteredApplications, setFilteredApplications] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  useEffect(() => {
    if (params.id) {
      fetchData()
    }
  }, [params.id])

  useEffect(() => {
    filterApplications()
  }, [applications, searchQuery, statusFilter])

  const fetchData = async () => {
    if (!params.id) return

    try {
      // Fetch opportunity
      const { data: oppData, error: oppError } = await supabase
        .from("opportunities")
        .select("*")
        .eq("id", params.id as string)
        .single()

      if (oppError) throw oppError
      setOpportunity(oppData)

      // Fetch applications
      const { data: appsData, error: appsError } = await supabase
        .from("applications")
        .select(`
          *,
          student:users!applications_student_id_fkey(
            id,
            first_name,
            last_name,
            email,
            student_profile:student_profiles(*)
          )
        `)
        .eq("opportunity_id", params.id as string)
        .order("created_at", { ascending: false })

      if (appsError) throw appsError
      setApplications(appsData || [])
      setFilteredApplications(appsData || [])
    } catch (error) {
      console.error("Error fetching data:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudieron cargar los aplicantes",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const filterApplications = () => {
    let filtered = [...applications]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (app) =>
          app.student?.first_name?.toLowerCase().includes(query) ||
          app.student?.last_name?.toLowerCase().includes(query) ||
          app.student?.email?.toLowerCase().includes(query) ||
          app.student?.student_profile?.university?.toLowerCase().includes(query) ||
          app.student?.student_profile?.degree?.toLowerCase().includes(query)
      )
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((app) => app.status === statusFilter)
    }

    setFilteredApplications(filtered)
  }

  const handleStatusChange = async (applicationId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from("applications")
        .update({ status: newStatus } as never)
        .eq("id", applicationId)

      if (error) throw error

      setApplications((prev) =>
        prev.map((app) => (app.id === applicationId ? { ...app, status: newStatus } : app))
      )

      toast({
        variant: "success",
        title: "Estado actualizado",
        description: `Aplicación marcada como ${statusConfig[newStatus].label.toLowerCase()}`,
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo actualizar el estado",
      })
    }
  }

  const handleDownloadCV = (cvUrl: string, studentName: string) => {
    window.open(cvUrl, "_blank")
    toast({
      title: "Descargando CV",
      description: `CV de ${studentName}`,
    })
  }

  const statusCounts = {
    all: applications.length,
    submitted: applications.filter((a) => a.status === "submitted").length,
    reviewed: applications.filter((a) => a.status === "reviewed").length,
    accepted: applications.filter((a) => a.status === "accepted").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <Spinner size="lg" />
            <p className="text-gray-600">Cargando aplicantes...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/dashboard/company/opportunities">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a mis oportunidades
          </Link>
        </Button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{opportunity?.title}</h1>
                <p className="text-gray-600">
                  {applications.length} {applications.length === 1 ? "aplicante" : "aplicantes"}
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card className="border-l-4 border-l-gray-500">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold">{statusCounts.all}</div>
                <p className="text-sm text-gray-600">Total</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-blue-600">{statusCounts.submitted}</div>
                <p className="text-sm text-gray-600">Nuevas</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-purple-600">{statusCounts.reviewed}</div>
                <p className="text-sm text-gray-600">Revisadas</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-green-600">{statusCounts.accepted}</div>
                <p className="text-sm text-gray-600">Aceptadas</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-red-500">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-red-600">{statusCounts.rejected}</div>
                <p className="text-sm text-gray-600">Rechazadas</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Buscar por nombre, email, universidad..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrar por estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los estados</SelectItem>
                  <SelectItem value="submitted">Enviadas</SelectItem>
                  <SelectItem value="reviewed">Revisadas</SelectItem>
                  <SelectItem value="accepted">Aceptadas</SelectItem>
                  <SelectItem value="rejected">Rechazadas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <Card>
            <CardContent className="text-center py-16">
              <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {applications.length === 0
                  ? "No hay aplicantes aún"
                  : "No se encontraron aplicantes"}
              </h3>
              <p className="text-gray-600">
                {applications.length === 0
                  ? "Los aplicantes aparecerán aquí cuando los estudiantes apliquen"
                  : "Intenta ajustar los filtros de búsqueda"}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredApplications.map((application) => (
              <Card
                key={application.id}
                className="hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    {/* Avatar */}
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 text-xl font-bold text-primary">
                      {application.student?.first_name?.[0]}
                      {application.student?.last_name?.[0]}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-semibold mb-1">
                            {application.student?.first_name} {application.student?.last_name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">
                            {application.student?.email}
                          </p>

                          {application.student?.student_profile && (
                            <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                              {application.student.student_profile.university && (
                                <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                                  <GraduationCap className="h-3 w-3" />
                                  <span>{application.student.student_profile.university}</span>
                                </div>
                              )}
                              {application.student.student_profile.degree && (
                                <div className="bg-gray-100 px-3 py-1 rounded-full">
                                  {application.student.student_profile.degree}
                                </div>
                              )}
                              {application.student.student_profile.graduation_year && (
                                <div className="bg-gray-100 px-3 py-1 rounded-full">
                                  Graduación {application.student.student_profile.graduation_year}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        <Badge className={statusConfig[application.status].color}>
                          {statusConfig[application.status].label}
                        </Badge>
                      </div>

                      {/* Skills */}
                      {application.student?.student_profile?.skills && (
                        <div className="mb-3">
                          <p className="text-sm font-medium text-gray-700 mb-2">Habilidades:</p>
                          <div className="flex flex-wrap gap-2">
                            {application.student.student_profile.skills.map((skill: string, i: number) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Cover Letter */}
                      {application.cover_letter && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
                          <p className="text-sm font-medium text-blue-900 mb-1">
                            Carta de presentación:
                          </p>
                          <p className="text-sm text-blue-800">{application.cover_letter}</p>
                        </div>
                      )}

                      {/* Applied Time */}
                      <p className="text-xs text-gray-500 mb-4">
                        Aplicó{" "}
                        {formatDistanceToNow(new Date(application.created_at), {
                          addSuffix: true,
                          locale: es,
                        })}
                      </p>

                      {/* Actions */}
                      <div className="flex flex-wrap gap-2">
                        {application.student?.student_profile?.cv_url && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              handleDownloadCV(
                                application.student.student_profile.cv_url,
                                `${application.student.first_name} ${application.student.last_name}`
                              )
                            }
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Descargar CV
                          </Button>
                        )}

                        {application.student?.student_profile?.linkedin_url && (
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                          >
                            <a
                              href={application.student.student_profile.linkedin_url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <LinkIcon className="h-4 w-4 mr-2" />
                              LinkedIn
                            </a>
                          </Button>
                        )}

                        <div className="flex-1" />

                        {/* Status Change Buttons */}
                        {application.status !== "reviewed" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleStatusChange(application.id, "reviewed")}
                            className="hover:bg-purple-100 hover:text-purple-700"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Marcar como revisada
                          </Button>
                        )}

                        {application.status !== "accepted" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleStatusChange(application.id, "accepted")}
                            className="hover:bg-green-100 hover:text-green-700"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Aceptar
                          </Button>
                        )}

                        {application.status !== "rejected" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleStatusChange(application.id, "rejected")}
                            className="hover:bg-red-100 hover:text-red-700"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Rechazar
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ViewApplicantsPage() {
  return (
    <ProtectedRoute requireRole="company">
      <ViewApplicantsContent />
    </ProtectedRoute>
  )
}
