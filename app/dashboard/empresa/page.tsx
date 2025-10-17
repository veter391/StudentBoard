"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"
import { Navbar } from "@/components/shared/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import {
  Briefcase, Plus, Users, Eye, TrendingUp,
  Building2, MapPin, Calendar, ArrowRight, BarChart3
} from "lucide-react"
import Link from "next/link"
import { formatDistanceToNow, format, subDays, startOfDay } from "date-fns"
import { es } from "date-fns/locale"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

function CompanyDashboardContent() {
  const router = useRouter()
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState({
    totalOpportunities: 0,
    activeOpportunities: 0,
    totalApplicants: 0,
    averageApplicantsPerOpp: 0,
  })
  const [applicationsOverTime, setApplicationsOverTime] = useState<any[]>([])
  const [recentApplications, setRecentApplications] = useState<any[]>([])
  const [topOpportunities, setTopOpportunities] = useState<any[]>([])

  useEffect(() => {
    fetchDashboardData()
  }, [user])

  const fetchDashboardData = async () => {
    if (!user?.id) return

    try {
      // Fetch opportunities
      const { data: opportunitiesData } = await supabase
        .from("opportunities")
        .select(`
          *,
          applications(count)
        `)
        .eq("company_id", user.id)
        .order("created_at", { ascending: false })

      const opportunities = opportunitiesData || []
      const activeOpportunities = opportunities.filter((o: any) => o.status === "active")

      // Calculate stats
      const totalOpportunities = opportunities.length
      const totalApplicants = opportunities.reduce(
        (acc: number, opp: any) => acc + (opp.applications?.[0]?.count || 0),
        0
      )
      const averageApplicantsPerOpp = totalOpportunities > 0
        ? Math.round(totalApplicants / totalOpportunities)
        : 0

      setStats({
        totalOpportunities,
        activeOpportunities: activeOpportunities.length,
        totalApplicants,
        averageApplicantsPerOpp,
      })

      // Fetch all applications for this company's opportunities
      const opportunityIds = opportunities.map((o: any) => o.id)

      if (opportunityIds.length > 0) {
        const { data: applicationsData } = await supabase
          .from("applications")
          .select(`
            *,
            opportunity:opportunities!inner(
              id,
              title,
              company_id
            ),
            student:users!applications_student_id_fkey(
              id,
              first_name,
              last_name,
              email,
              student_profile:student_profiles(university, degree)
            )
          `)
          .in("opportunity_id", opportunityIds)
          .eq("opportunity.company_id", user.id)
          .order("created_at", { ascending: false })

        const applications = applicationsData || []

        // Recent applications (last 5)
        setRecentApplications(applications.slice(0, 5))

        // Applications over time (last 7 days)
        const last7Days = Array.from({ length: 7 }, (_, i) => {
          const date = subDays(new Date(), 6 - i)
          return {
            date: format(date, "dd/MM"),
            fullDate: startOfDay(date),
            aplicaciones: 0,
          }
        })

        applications.forEach((app: any) => {
          const appDate = startOfDay(new Date(app.created_at))
          const dayData = last7Days.find(
            (d) => d.fullDate.getTime() === appDate.getTime()
          )
          if (dayData) {
            dayData.aplicaciones++
          }
        })

        setApplicationsOverTime(last7Days)

        // Top opportunities by applicant count
        const oppWithCounts = opportunities
          .map((opp: any) => ({
            id: opp.id,
            title: opp.title,
            count: opp.applications?.[0]?.count || 0,
          }))
          .sort((a: any, b: any) => b.count - a.count)
          .slice(0, 5)

        setTopOpportunities(oppWithCounts)
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <Spinner size="lg" />
            <p className="text-gray-600">Cargando tu dashboard...</p>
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard de Empresa</h1>
            <p className="text-gray-600">
              Panel de control y analíticas de tus oportunidades
            </p>
          </div>
          <Button asChild size="lg" className="hidden md:flex">
            <Link href="/dashboard/company/publicar">
              <Plus className="h-5 w-5 mr-2" />
              Nueva Oportunidad
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Oportunidades
              </CardTitle>
              <Briefcase className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {stats.totalOpportunities}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {stats.activeOpportunities} activas
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Aplicantes
              </CardTitle>
              <Users className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {stats.totalApplicants}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Aplicaciones recibidas
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Promedio
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">
                {stats.averageApplicantsPerOpp}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Aplicantes por oportunidad
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Activas
              </CardTitle>
              <Eye className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {stats.activeOpportunities}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Oportunidades abiertas
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Applications Over Time Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Aplicaciones de los Últimos 7 Días
              </CardTitle>
            </CardHeader>
            <CardContent>
              {applicationsOverTime.some((d) => d.aplicaciones > 0) ? (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={applicationsOverTime}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="date"
                        tick={{ fill: "#6b7280", fontSize: 12 }}
                      />
                      <YAxis
                        tick={{ fill: "#6b7280", fontSize: 12 }}
                        allowDecimals={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                        cursor={{ fill: "rgba(0, 200, 255, 0.1)" }}
                      />
                      <Bar
                        dataKey="aplicaciones"
                        fill="url(#colorGradient)"
                        radius={[8, 8, 0, 0]}
                      />
                      <defs>
                        <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00C8FF" stopOpacity={1} />
                          <stop offset="100%" stopColor="#0066FF" stopOpacity={0.8} />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-80 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm">No hay datos disponibles</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Top Opportunities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Top Oportunidades
              </CardTitle>
            </CardHeader>
            <CardContent>
              {topOpportunities.length > 0 ? (
                <div className="space-y-4">
                  {topOpportunities.map((opp: any, index: number) => (
                    <div
                      key={opp.id}
                      className="flex items-center gap-3 p-3 rounded-lg border hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex-shrink-0 font-bold text-primary">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm line-clamp-2">
                          {opp.title}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {opp.count} {opp.count === 1 ? "aplicante" : "aplicantes"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Briefcase className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No hay datos disponibles</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Applications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Aplicaciones Recientes
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/company/opportunities">
                Ver todo <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentApplications.length > 0 ? (
              <div className="space-y-4">
                {recentApplications.map((application: any) => (
                  <div
                    key={application.id}
                    className="flex items-start gap-4 p-4 rounded-lg border hover:border-primary/50 transition-colors"
                  >
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 text-lg font-bold text-primary">
                      {application.student?.first_name?.[0]}
                      {application.student?.last_name?.[0]}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm mb-1">
                        {application.student?.first_name} {application.student?.last_name}
                      </h4>
                      <p className="text-xs text-gray-600 mb-2">
                        Aplicó a: <strong>{application.opportunity?.title}</strong>
                      </p>
                      <div className="flex items-center gap-2">
                        {application.student?.student_profile?.university && (
                          <Badge variant="outline" className="text-xs">
                            {application.student.student_profile.university}
                          </Badge>
                        )}
                        <Badge
                          variant="secondary"
                          className={
                            application.status === "submitted"
                              ? "bg-blue-100 text-blue-700"
                              : application.status === "reviewed"
                              ? "bg-purple-100 text-purple-700"
                              : application.status === "accepted"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }
                        >
                          {application.status === "submitted"
                            ? "Enviada"
                            : application.status === "reviewed"
                            ? "Revisada"
                            : application.status === "accepted"
                            ? "Aceptada"
                            : "Rechazada"}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(application.created_at), {
                          addSuffix: true,
                          locale: es,
                        })}
                      </span>
                      <Button variant="outline" size="sm" asChild>
                        <Link
                          href={`/dashboard/company/opportunities/${application.opportunity_id}/applications`}
                        >
                          Ver detalles
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm mb-4">No hay aplicaciones recientes</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/dashboard/company/publicar">
                    <Plus className="h-4 w-4 mr-2" />
                    Publicar Oportunidad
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
            <Link href="/dashboard/company/publicar">
              <div className="flex items-center gap-3">
                <Plus className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Nueva Oportunidad</div>
                  <div className="text-xs opacity-90">
                    Publica una nueva oferta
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
            <Link href="/dashboard/company/opportunities">
              <div className="flex items-center gap-3">
                <Briefcase className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Mis Oportunidades</div>
                  <div className="text-xs text-gray-600">
                    Gestiona tus publicaciones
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
            <Link href="/dashboard/company/opportunities">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6" />
                <div className="text-left">
                  <div className="font-semibold">Ver Aplicantes</div>
                  <div className="text-xs text-gray-600">
                    Revisa candidatos
                  </div>
                </div>
              </div>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function CompanyDashboardPage() {
  return (
    <ProtectedRoute requireRole="company">
      <CompanyDashboardContent />
    </ProtectedRoute>
  )
}
