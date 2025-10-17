"use client"

import { useState, useEffect } from "react"

export const dynamic = 'force-dynamic'
import { supabase } from "@/lib/supabase/client"
import { OpportunityCard } from "@/components/opportunities/OpportunityCard"
import { OpportunityFilters } from "@/components/opportunities/OpportunityFilters"
import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { useAuth } from "@/lib/hooks/useAuth"
import { useToast } from "@/components/ui/use-toast"
import { Briefcase, Filter, Grid3x3, List } from "lucide-react"

interface FiltersState {
  search: string
  types: string[]
  locations: string[]
  locationTypes: string[]
}

export default function OpportunitiesPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [opportunities, setOpportunities] = useState<any[]>([])
  const [filteredOpportunities, setFilteredOpportunities] = useState<any[]>([])
  const [savedOpportunities, setSavedOpportunities] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Fetch opportunities
  useEffect(() => {
    fetchOpportunities()
    if (user) {
      fetchSavedOpportunities()
    }
  }, [user])

  const fetchOpportunities = async () => {
    try {
      const { data, error } = await supabase
        .from("opportunities")
        .select(`
          *,
          company:users!opportunities_company_id_fkey(
            id,
            first_name,
            last_name,
            company_profile:company_profiles(company_name, logo_url)
          )
        `)
        .eq("status", "active")
        .order("created_at", { ascending: false })

      if (error) throw error

      setOpportunities(data || [])
      setFilteredOpportunities(data || [])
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

  const fetchSavedOpportunities = async () => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from("saved_opportunities")
        .select("opportunity_id")
        .eq("user_id", user.id)

      if (error) throw error

      const savedIds = new Set(data?.map((item: any) => item.opportunity_id) || [])
      setSavedOpportunities(savedIds)
    } catch (error) {
      console.error("Error fetching saved opportunities:", error)
    }
  }

  const handleSaveOpportunity = async (opportunityId: string) => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Inicia sesión",
        description: "Debes iniciar sesión para guardar oportunidades",
      })
      return
    }

    try {
      const { error } = await supabase.from("saved_opportunities").insert({
        user_id: user.id,
        opportunity_id: opportunityId,
      } as never)

      if (error) throw error

      setSavedOpportunities((prev) => new Set([...prev, opportunityId]))
      toast({
        variant: "success",
        title: "Oportunidad guardada",
        description: "La oportunidad se ha guardado en tu lista",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo guardar la oportunidad",
      })
    }
  }

  const handleUnsaveOpportunity = async (opportunityId: string) => {
    if (!user) return

    try {
      const { error } = await supabase
        .from("saved_opportunities")
        .delete()
        .eq("user_id", user.id)
        .eq("opportunity_id", opportunityId)

      if (error) throw error

      setSavedOpportunities((prev) => {
        const newSet = new Set(prev)
        newSet.delete(opportunityId)
        return newSet
      })

      toast({
        title: "Oportunidad eliminada",
        description: "La oportunidad se ha eliminado de tu lista",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo eliminar la oportunidad",
      })
    }
  }

  const handleFilterChange = (filters: FiltersState) => {
    let filtered = [...opportunities]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(
        (opp) =>
          opp.title.toLowerCase().includes(searchLower) ||
          opp.description.toLowerCase().includes(searchLower) ||
          opp.company?.company_profile?.company_name.toLowerCase().includes(searchLower)
      )
    }

    // Type filter
    if (filters.types.length > 0) {
      filtered = filtered.filter((opp) => filters.types.includes(opp.type))
    }

    // Location type filter
    if (filters.locationTypes.length > 0) {
      filtered = filtered.filter((opp) => filters.locationTypes.includes(opp.location_type))
    }

    // Location filter
    if (filters.locations.length > 0) {
      filtered = filtered.filter((opp) =>
        filters.locations.some((loc) => opp.location.includes(loc))
      )
    }

    setFilteredOpportunities(filtered)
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

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center">
              <Briefcase className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Explora Oportunidades</h1>
              <p className="text-lg text-white/90 mt-2">
                {filteredOpportunities.length} oportunidades disponibles
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } lg:block w-80 flex-shrink-0 space-y-6 self-start sticky top-8`}
          >
            <OpportunityFilters onFilterChange={handleFilterChange} isLoading={isLoading} />
          </aside>

          {/* Opportunities Grid */}
          <main className="flex-1 min-w-0">
            {/* Controls */}
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4 mr-2" />
                {showFilters ? "Ocultar" : "Mostrar"} Filtros
              </Button>

              <div className="flex items-center gap-2 ml-auto">
                <span className="text-sm text-gray-600 mr-2">Vista:</span>
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Mostrando <strong>{filteredOpportunities.length}</strong> de{" "}
                <strong>{opportunities.length}</strong> oportunidades
              </p>
            </div>

            {/* Opportunities Grid/List */}
            {filteredOpportunities.length === 0 ? (
              <div className="text-center py-16">
                <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No se encontraron oportunidades
                </h3>
                <p className="text-gray-600 mb-6">
                  Intenta ajustar tus filtros o buscar con otros términos
                </p>
                <Button onClick={() => handleFilterChange({ search: "", types: [], locations: [], locationTypes: [] })}>
                  Limpiar filtros
                </Button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                    : "space-y-4"
                }
              >
                {filteredOpportunities.map((opportunity) => (
                  <OpportunityCard
                    key={opportunity.id}
                    id={opportunity.id}
                    title={opportunity.title}
                    company={
                      opportunity.company?.company_profile?.company_name ||
                      "Empresa Confidencial"
                    }
                    companyLogo={opportunity.company?.company_profile?.logo_url}
                    location={opportunity.location}
                    locationType={opportunity.location_type}
                    type={opportunity.type}
                    description={opportunity.description}
                    deadline={opportunity.deadline}
                    postedAt={opportunity.created_at}
                    isSaved={savedOpportunities.has(opportunity.id)}
                    onSave={handleSaveOpportunity}
                    onUnsave={handleUnsaveOpportunity}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}
