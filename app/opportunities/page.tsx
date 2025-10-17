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
      const { data: oppsData, error: oppsError } = await supabase
        .from("opportunities")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })

      if (oppsError) throw oppsError

      // Fetch company profiles
      if (oppsData && oppsData.length > 0) {
        const companyIds = [...new Set(oppsData.map((o: any) => o.company_id).filter(Boolean))]

        if (companyIds.length > 0) {
          const { data: companiesData, error: companiesError } = await supabase
            .from("company_profiles")
            .select("user_id, company_name, logo_url")
            .in("user_id", companyIds)

          if (companiesError) throw companiesError

          const companiesMap = new Map(companiesData?.map((c: any) => [c.user_id, c]) || [])

          oppsData.forEach((opp: any) => {
            opp.company_profiles = companiesMap.get(opp.company_id) || null
          })
        }
      }

      setOpportunities(oppsData || [])
      setFilteredOpportunities(oppsData || [])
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
        .eq("student_id", user.id)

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
        student_id: user.id,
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
        .eq("student_id", user.id)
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
          opp.company_profiles?.company_name?.toLowerCase().includes(searchLower)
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
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-8 sm:py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Briefcase className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Explora Oportunidades</h1>
              <p className="text-sm sm:text-base md:text-lg text-white/90 mt-1 sm:mt-2">
                {filteredOpportunities.length} oportunidades disponibles
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } lg:block w-full lg:w-80 flex-shrink-0 space-y-6 lg:self-start lg:sticky lg:top-20`}
          >
            <OpportunityFilters onFilterChange={handleFilterChange} isLoading={isLoading} />
          </aside>

          {/* Opportunities Grid */}
          <main className="flex-1 min-w-0">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden w-full sm:w-auto"
              >
                <Filter className="h-4 w-4 mr-2" />
                {showFilters ? "Ocultar" : "Mostrar"} Filtros
              </Button>

              <div className="flex items-center gap-2 w-full sm:w-auto sm:ml-auto">
                <span className="text-xs sm:text-sm text-gray-600 mr-1 sm:mr-2">Vista:</span>
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="flex-1 sm:flex-initial"
                >
                  <Grid3x3 className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="flex-1 sm:flex-initial"
                >
                  <List className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-xs sm:text-sm text-gray-600">
                Mostrando <strong>{filteredOpportunities.length}</strong> de{" "}
                <strong>{opportunities.length}</strong> oportunidades
              </p>
            </div>

            {/* Opportunities Grid/List */}
            {filteredOpportunities.length === 0 ? (
              <div className="text-center py-12 sm:py-16 px-4">
                <div className="h-20 w-20 sm:h-24 sm:w-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  No se encontraron oportunidades
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                  Intenta ajustar tus filtros o buscar con otros términos
                </p>
                <Button onClick={() => handleFilterChange({ search: "", types: [], locations: [], locationTypes: [] })} className="text-sm sm:text-base">
                  Limpiar filtros
                </Button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                    : "space-y-3 sm:space-y-4"
                }
              >
                {filteredOpportunities.map((opportunity) => (
                  <OpportunityCard
                    key={opportunity.id}
                    id={opportunity.id}
                    title={opportunity.title}
                    company={
                      opportunity.company_profiles?.company_name ||
                      "Empresa Confidencial"
                    }
                    companyLogo={opportunity.company_profiles?.logo_url}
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
