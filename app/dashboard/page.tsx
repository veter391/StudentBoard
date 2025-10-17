"use client"

import { useState, useEffect } from "react"

export const dynamic = 'force-dynamic'
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DashboardSkeleton } from "@/components/loading/DashboardSkeleton"
import {
  Briefcase, FileText, CheckCircle, TrendingUp,
  Building2, MapPin, Calendar, Clock, ArrowRight, Heart
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

const statusConfig: any = {
  submitted: { label: "Enviadas", color: "#3B82F6" },
  reviewed: { label: "Revisadas", color: "#A855F7" },
  accepted: { label: "Aceptadas", color: "#22C55E" },
  rejected: { label: "Rechazadas", color: "#EF4444" },
}

function DashboardContent() {
  const router = useRouter()
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState({
    totalApplications: 0,
    savedOpportunities: 0,
    acceptedApplications: 0,
    responseRate: 0,
  })
  const [applicationsByStatus, setApplicationsByStatus] = useState<any[]>([])
  const [recentActivity, setRecentActivity] = useState<any[]>([])
  const [recommendedOpportunities, setRecommendedOpportunities] = useState<any[]>([])
  const [studentProfile, setStudentProfile] = useState<any>(null)

  useEffect(() => {
    fetchDashboardData()
  }, [user])

  const fetchDashboardData = async () => {
    if (!user?.id) return

    try {
      // Fetch student profile
      const { data: profileData } = await supabase
        .from("student_profiles")
        .select("*")
        .eq("user_id", user.id)
        .single()

      setStudentProfile(profileData)

      // Fetch applications with opportunities only
      const { data: applicationsData } = await supabase
        .from("applications")
        .select(`
          *,
          opportunity:opportunities(*)
        `)
        .eq("student_id", user.id)
        .order("applied_at", { ascending: false })

      const applications = applicationsData || []

      // Get unique company IDs and fetch company profiles
      if (applications.length > 0) {
        const companyIds = [...new Set(applications.map((a: any) => a.opportunity?.company_id).filter(Boolean))]

        if (companyIds.length > 0) {
          const { data: companiesData } = await supabase
            .from("company_profiles")
            .select("user_id, company_name, logo_url")
            .in("user_id", companyIds)

          const companiesMap = new Map(companiesData?.map((c: any) => [c.user_id, c]) || [])

          // Enrich applications with company data
          applications.forEach((app: any) => {
            if (app.opportunity) {
              app.opportunity.company_profiles = companiesMap.get(app.opportunity.company_id) || null
            }
          })
        }
      }

      // Calculate stats
      const totalApplications = applications.length
      const acceptedApplications = applications.filter((a: any) => a.status === "accepted").length
      const respondedApplications = applications.filter(
        (a: any) => a.status === "accepted" || a.status === "rejected"
      ).length
      const responseRate = totalApplications > 0
        ? Math.round((respondedApplications / totalApplications) * 100)
        : 0

      // Group by status for chart
      const statusGroups = [
        { name: "Enviadas", value: applications.filter((a: any) => a.status === "submitted").length, color: "#3B82F6" },
        { name: "Revisadas", value: applications.filter((a: any) => a.status === "reviewed").length, color: "#A855F7" },
        { name: "Aceptadas", value: applications.filter((a: any) => a.status === "accepted").length, color: "#22C55E" },
        { name: "Rechazadas", value: applications.filter((a: any) => a.status === "rejected").length, color: "#EF4444" },
      ].filter((s) => s.value > 0)

      setApplicationsByStatus(statusGroups)
      setRecentActivity(applications.slice(0, 5))

      // Fetch saved opportunities
      const { data: savedData } = await supabase
        .from("saved_opportunities")
        .select("opportunity_id")
        .eq("student_id", user.id)

      const savedOpportunities = savedData?.length || 0

      setStats({
        totalApplications,
        savedOpportunities,
        acceptedApplications,
        responseRate,
      })

      // Fetch recommended opportunities (active, not applied to)
      const appliedIds = applications.map((a: any) => a.opportunity_id)

      let recommendedQuery = supabase
        .from("opportunities")
        .select("*")
        .eq("status", "active")

      // Only filter out applied opportunities if there are any
      if (appliedIds.length > 0) {
        recommendedQuery = recommendedQuery.not("id", "in", `(${appliedIds.join(",")})`)
      }

      const { data: recommendedData } = await recommendedQuery
        .order("created_at", { ascending: false })
        .limit(3)

      // Fetch company profiles for recommended opportunities
      if (recommendedData && recommendedData.length > 0) {
        const recCompanyIds = [...new Set(recommendedData.map((o: any) => o.company_id).filter(Boolean))]

        if (recCompanyIds.length > 0) {
          const { data: recCompaniesData } = await supabase
            .from("company_profiles")
            .select("user_id, company_name, logo_url")
            .in("user_id", recCompanyIds)

          const recCompaniesMap = new Map(recCompaniesData?.map((c: any) => [c.user_id, c]) || [])

          recommendedData.forEach((opp: any) => {
            opp.company_profiles = recCompaniesMap.get(opp.company_id) || null
          })
        }
      }

      setRecommendedOpportunities(recommendedData || [])
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <DashboardSkeleton />
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Hola, {user?.first_name || "Estudiante"}
          </h1>
          <p className="text-gray-600">
            Aquí está un resumen de tu actividad en StudentBoard
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Aplicaciones
              </CardTitle>
              <FileText className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {stats.totalApplications}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Postulaciones enviadas
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Guardadas
              </CardTitle>
              <Heart className="h-5 w-5 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">
                {stats.savedOpportunities}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Oportunidades guardadas
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Aceptadas
              </CardTitle>
              <CheckCircle className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {stats.acceptedApplications}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Aplicaciones aceptadas
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Tasa de Respuesta
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {stats.responseRate}%
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Empresas que respondieron
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Application Status Chart */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Estado de Aplicaciones
              </CardTitle>
            </CardHeader>
            <CardContent>
              {applicationsByStatus.length > 0 ? (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={applicationsByStatus}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {applicationsByStatus.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <FileText className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm">No hay aplicaciones aún</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Actividad Reciente
              </CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/applications">
                  Ver todo <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {recentActivity.length > 0 ? (
                <div className="space-y-4">
                  {recentActivity.map((activity: any) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 p-4 rounded-lg border hover:border-primary/50 transition-colors"
                    >
                      {activity.opportunity?.company_profiles?.logo_url ? (
                        <div className="h-12 w-12 rounded-lg overflow-hidden border bg-white flex-shrink-0">
                          <Image
                            src={activity.opportunity.company_profiles.logo_url}
                            alt="Company"
                            width={48}
                            height={48}
                            className="h-full w-full object-contain p-1"
                          />
                        </div>
                      ) : (
                        <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm mb-1">
                          {activity.opportunity?.title}
                        </h4>
                        <p className="text-xs text-gray-600 mb-2">
                          {activity.opportunity?.company_profiles?.company_name}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="secondary"
                            className={
                              activity.status === "submitted"
                                ? "bg-blue-100 text-blue-700"
                                : activity.status === "reviewed"
                                ? "bg-purple-100 text-purple-700"
                                : activity.status === "accepted"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }
                          >
                            {statusConfig[activity.status]?.label}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(activity.updated_at), {
                              addSuffix: true,
                              locale: es,
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Clock className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No hay actividad reciente</p>
                  <Button variant="outline" size="sm" asChild className="mt-4">
                    <Link href="/opportunities">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Explorar Oportunidades
                    </Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recommended Opportunities */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Oportunidades Recomendadas
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/opportunities">
                Ver más <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recommendedOpportunities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendedOpportunities.map((opportunity: any) => (
                  <Link
                    key={opportunity.id}
                    href={`/opportunities/${opportunity.id}`}
                    className="block"
                  >
                    <div className="border rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:border-primary/50 h-full">
                      <div className="flex items-start gap-3 mb-3">
                        {opportunity.company_profiles?.logo_url ? (
                          <div className="h-12 w-12 rounded-lg overflow-hidden border bg-white flex-shrink-0">
                            <Image
                              src={opportunity.company_profiles.logo_url}
                              alt="Company"
                              width={48}
                              height={48}
                              className="h-full w-full object-contain p-1"
                            />
                          </div>
                        ) : (
                          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                            <Building2 className="h-6 w-6 text-primary" />
                          </div>
                        )}

                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                            {opportunity.title}
                          </h3>
                          <p className="text-xs text-gray-600">
                            {opportunity.company_profiles?.company_name}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
                        <MapPin className="h-3 w-3" />
                        <span className="line-clamp-1">{opportunity.location}</span>
                      </div>

                      <div className="flex gap-2">
                        <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                          {opportunity.type === "internship"
                            ? "Prácticas"
                            : opportunity.type === "part-time"
                            ? "Tiempo Parcial"
                            : "Nivel de Entrada"}
                        </Badge>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Briefcase className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm mb-4">No hay recomendaciones disponibles</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/opportunities">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Explorar Oportunidades
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Button
            asChild
            size="lg"
            className="h-auto py-6 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          >
            <Link href="/opportunities">
              <div className="flex items-center gap-3">
                <Briefcase className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Explorar Oportunidades</div>
                  <div className="text-xs opacity-90">
                    Encuentra tu próximo desafío
                  </div>
                </div>
              </div>
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-auto py-6 border-2"
          >
            <Link href="/applications">
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Mis Aplicaciones</div>
                  <div className="text-xs text-gray-600">
                    Ver estado de postulaciones
                  </div>
                </div>
              </div>
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-auto py-6 border-2"
          >
            <Link href="/profile/configurar">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Mejorar Perfil</div>
                  <div className="text-xs text-gray-600">
                    Destaca ante empresas
                  </div>
                </div>
              </div>
            </Link>
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function DashboardPage() {
  return <DashboardContent />
}
