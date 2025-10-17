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
import { useToast } from "@/components/ui/use-toast"
import { Switch } from "@/components/ui/switch"
import {
  Briefcase, Plus, Users, Eye, Edit, Trash2,
  MapPin, Calendar, MoreVertical, TrendingUp
} from "lucide-react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

function ManageOpportunitiesContent() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [opportunities, setOpportunities] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    fetchOpportunities()
  }, [user])

  const fetchOpportunities = async () => {
    if (!user?.id) return

    try {
      const { data, error } = await supabase
        .from("opportunities")
        .select(`
          *,
          applications_count:applications(count)
        `)
        .eq("company_id", user.id)
        .order("created_at", { ascending: false })

      if (error) throw error
      setOpportunities(data || [])
    } catch (error) {
      console.error("Error fetching opportunities:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudieron cargar las oportunidades",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "closed" : "active"

    try {
      const { error } = await supabase
        .from("opportunities")
        .update({ status: newStatus } as never)
        .eq("id", id)

      if (error) throw error

      setOpportunities((prev) =>
        prev.map((opp) => (opp.id === id ? { ...opp, status: newStatus } : opp))
      )

      toast({
        variant: "success",
        title: "Estado actualizado",
        description: `Oportunidad ${newStatus === "active" ? "activada" : "cerrada"}`,
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo actualizar el estado",
      })
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return

    setIsDeleting(true)

    try {
      const { error } = await supabase
        .from("opportunities")
        .delete()
        .eq("id", deleteId)

      if (error) throw error

      setOpportunities((prev) => prev.filter((opp) => opp.id !== deleteId))
      setDeleteId(null)

      toast({
        variant: "success",
        title: "Oportunidad eliminada",
        description: "La oportunidad ha sido eliminada",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo eliminar la oportunidad",
      })
    } finally {
      setIsDeleting(false)
    }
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <Spinner size="lg" />
            <p className="text-gray-600">Cargando oportunidades...</p>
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
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Mis Oportunidades</h1>
              <p className="text-gray-600">{opportunities.length} oportunidades publicadas</p>
            </div>
          </div>
          <Button asChild size="lg">
            <Link href="/dashboard/company/publicar">
              <Plus className="h-5 w-5 mr-2" />
              Nueva Oportunidad
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Oportunidades</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{opportunities.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {opportunities.filter((o) => o.status === "active").length} activas
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Aplicaciones</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {opportunities.reduce((acc, opp) => acc + (opp.applications_count?.[0]?.count || 0), 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                De todas tus oportunidades
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Promedio por Oportunidad</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {opportunities.length > 0
                  ? Math.round(
                      opportunities.reduce((acc, opp) => acc + (opp.applications_count?.[0]?.count || 0), 0) /
                        opportunities.length
                    )
                  : 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Aplicaciones por oportunidad</p>
            </CardContent>
          </Card>
        </div>

        {/* Opportunities List */}
        {opportunities.length === 0 ? (
          <Card>
            <CardContent className="text-center py-16">
              <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No tienes oportunidades publicadas
              </h3>
              <p className="text-gray-600 mb-6">
                Comienza publicando tu primera oportunidad para encontrar candidatos
              </p>
              <Button asChild>
                <Link href="/dashboard/company/publicar">
                  <Plus className="h-4 w-4 mr-2" />
                  Publicar Oportunidad
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {opportunities.map((opportunity) => (
              <Card
                key={opportunity.id}
                className="hover:shadow-md transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-2">{opportunity.title}</h3>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                              <Briefcase className="h-3 w-3 mr-1" />
                              {typeLabels[opportunity.type]}
                            </Badge>
                            <Badge variant="outline">
                              <MapPin className="h-3 w-3 mr-1" />
                              {locationTypeLabels[opportunity.location_type]}
                            </Badge>
                            {opportunity.status === "active" ? (
                              <Badge className="bg-green-100 text-green-700 border-green-200">
                                ● Activa
                              </Badge>
                            ) : (
                              <Badge variant="secondary">Cerrada</Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                        {opportunity.description}
                      </p>

                      <div className="flex items-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{opportunity.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>
                            Publicado{" "}
                            {formatDistanceToNow(new Date(opportunity.created_at), {
                              addSuffix: true,
                              locale: es,
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-primary font-medium">
                          <Users className="h-4 w-4" />
                          <span>
                            {opportunity.applications_count?.[0]?.count || 0} aplicaciones
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 ml-6">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">
                          {opportunity.status === "active" ? "Activa" : "Cerrada"}
                        </span>
                        <Switch
                          checked={opportunity.status === "active"}
                          onCheckedChange={() =>
                            handleToggleStatus(opportunity.id, opportunity.status)
                          }
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="hover:bg-primary hover:text-white transition-colors"
                        >
                          <Link href={`/dashboard/company/opportunities/${opportunity.id}/applications`}>
                            <Users className="h-4 w-4 mr-2" />
                            Ver Aplicantes
                          </Link>
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="hover:bg-blue-500 hover:text-white transition-colors"
                        >
                          <Link href={`/opportunities/${opportunity.id}`}>
                            <Eye className="h-4 w-4 mr-2" />
                            Ver
                          </Link>
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDeleteId(opportunity.id)}
                          className="hover:bg-destructive hover:text-white transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar oportunidad?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. La oportunidad y todas sus aplicaciones serán
              eliminadas permanentemente.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)} disabled={isDeleting}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? "Eliminando..." : "Eliminar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default function ManageOpportunitiesPage() {
  return (
    <ProtectedRoute requireRole="company">
      <ManageOpportunitiesContent />
    </ProtectedRoute>
  )
}
