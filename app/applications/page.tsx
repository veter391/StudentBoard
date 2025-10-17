"use client"

import { useState, useEffect } from "react"

export const dynamic = 'force-dynamic'
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Briefcase, Building2, MapPin, Calendar, FileText,
  CheckCircle, Clock, XCircle, Send
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { formatDistanceToNow, format } from "date-fns"
import { es } from "date-fns/locale"

const statusConfig: any = {
  submitted: {
    label: "Enviada",
    icon: Send,
    color: "bg-blue-100 text-blue-700 border-blue-200",
    dotColor: "bg-blue-500",
  },
  reviewed: {
    label: "Revisada",
    icon: CheckCircle,
    color: "bg-purple-100 text-purple-700 border-purple-200",
    dotColor: "bg-purple-500",
  },
  accepted: {
    label: "Aceptada",
    icon: CheckCircle,
    color: "bg-green-100 text-green-700 border-green-200",
    dotColor: "bg-green-500",
  },
  rejected: {
    label: "Rechazada",
    icon: XCircle,
    color: "bg-red-100 text-red-700 border-red-200",
    dotColor: "bg-red-500",
  },
}

function ApplicationsPageContent() {
  const { user } = useAuth()
  const [applications, setApplications] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    fetchApplications()
  }, [user])

  const fetchApplications = async () => {
    if (!user?.id) return

    try {
      // Fetch applications with opportunities only
      const { data: appsData, error: appsError } = await supabase
        .from("applications")
        .select(`
          *,
          opportunity:opportunities(*)
        `)
        .eq("student_id", user.id)
        .order("created_at", { ascending: false })

      if (appsError) throw appsError

      // Get unique company IDs from opportunities
      const companyIds = [...new Set(appsData?.map((app: any) => app.opportunity?.company_id).filter(Boolean) || [])]

      if (companyIds.length === 0) {
        setApplications(appsData || [])
        return
      }

      // Fetch company profiles for those IDs
      const { data: companiesData, error: companiesError } = await supabase
        .from("company_profiles")
        .select("user_id, company_name, logo_url")
        .in("user_id", companyIds)

      if (companiesError) throw companiesError

      // Map company profiles to opportunities
      const companiesMap = new Map(companiesData?.map((c: any) => [c.user_id, c]) || [])

      const enrichedApps = appsData?.map((app: any) => ({
        ...app,
        opportunity: {
          ...app.opportunity,
          company_profiles: companiesMap.get(app.opportunity?.company_id) || null
        }
      })) || []

      setApplications(enrichedApps)
    } catch (error) {
      console.error("Error fetching applications:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const filteredApplications = activeTab === "all"
    ? applications
    : applications.filter((app) => app.status === activeTab)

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
            <p className="text-gray-600">Cargando aplicaciones...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="h-16 w-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <FileText className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Mis Aplicaciones</h1>
            <p className="text-gray-600">
              {applications.length} {applications.length === 1 ? "aplicación" : "aplicaciones"} en total
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Enviadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{statusCounts.submitted}</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Revisadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">{statusCounts.reviewed}</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Aceptadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{statusCounts.accepted}</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Rechazadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{statusCounts.rejected}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Filter */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all" className="relative">
              Todas
              {statusCounts.all > 0 && (
                <span className="ml-2 text-xs bg-gray-200 px-2 py-0.5 rounded-full">
                  {statusCounts.all}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="submitted">
              Enviadas
              {statusCounts.submitted > 0 && (
                <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                  {statusCounts.submitted}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="reviewed">
              Revisadas
              {statusCounts.reviewed > 0 && (
                <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                  {statusCounts.reviewed}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="accepted">
              Aceptadas
              {statusCounts.accepted > 0 && (
                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  {statusCounts.accepted}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="rejected">
              Rechazadas
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            {applications.length === 0 ? (
              <Card>
                <CardContent className="text-center py-16">
                  <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No tienes aplicaciones
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Comienza explorando oportunidades y aplica a las que te interesen
                  </p>
                  <Button asChild>
                    <Link href="/opportunities">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Explorar Oportunidades
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : filteredApplications.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-gray-600">
                    No hay aplicaciones con el estado &quot;{statusConfig[activeTab]?.label || activeTab}&quot;
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((application) => {
                  const config = statusConfig[application.status]
                  const StatusIcon = config.icon

                  return (
                    <Card
                      key={application.id}
                      className="hover:shadow-lg transition-all duration-300 border-l-4"
                      style={{ borderLeftColor: config.dotColor.replace("bg-", "") }}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          {/* Company Logo */}
                          {application.opportunity?.company_profiles?.logo_url ? (
                            <div className="h-14 w-14 rounded-lg overflow-hidden border bg-white flex-shrink-0">
                              <Image
                                src={application.opportunity.company_profiles.logo_url}
                                alt="Company"
                                width={56}
                                height={56}
                                className="object-contain p-2"
                              />
                            </div>
                          ) : (
                            <div className="h-14 w-14 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                              <Building2 className="h-7 w-7 text-primary" />
                            </div>
                          )}

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold mb-1">
                                  {application.opportunity?.title}
                                </h3>
                                <p className="text-sm text-gray-600 flex items-center gap-1">
                                  <Building2 className="h-3 w-3" />
                                  {application.opportunity?.company_profiles?.company_name ||
                                    "Empresa"}
                                </p>
                              </div>

                              <Badge className={config.color} variant="secondary">
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {config.label}
                              </Badge>
                            </div>

                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                <span>{application.opportunity?.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>
                                  Aplicado{" "}
                                  {formatDistanceToNow(new Date(application.created_at), {
                                    addSuffix: true,
                                    locale: es,
                                  })}
                                </span>
                              </div>
                              {application.updated_at !== application.created_at && (
                                <div className="flex items-center gap-1 text-primary">
                                  <Clock className="h-4 w-4" />
                                  <span>
                                    Actualizado{" "}
                                    {formatDistanceToNow(new Date(application.updated_at), {
                                      addSuffix: true,
                                      locale: es,
                                    })}
                                  </span>
                                </div>
                              )}
                            </div>

                            {application.cover_letter && (
                              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                                <p className="text-sm text-gray-700 line-clamp-2">
                                  <strong>Carta de presentación:</strong> {application.cover_letter}
                                </p>
                              </div>
                            )}

                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" asChild>
                                <Link href={`/opportunities/${application.opportunity?.id}`}>
                                  Ver Oportunidad
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        </Tabs>
      </div>

      <Footer />
    </div>
  )
}

export default function ApplicationsPage() {
  return (
    <ProtectedRoute requireRole="student">
      <ApplicationsPageContent />
    </ProtectedRoute>
  )
}
