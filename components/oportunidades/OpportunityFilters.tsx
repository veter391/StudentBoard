"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, X, SlidersHorizontal } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"

interface FiltersState {
  search: string
  types: string[]
  locations: string[]
  locationTypes: string[]
}

interface OpportunityFiltersProps {
  onFilterChange: (filters: FiltersState) => void
  isLoading?: boolean
}

const OPPORTUNITY_TYPES = [
  { value: "internship", label: "Prácticas" },
  { value: "part-time", label: "Tiempo Parcial" },
  { value: "entry-level", label: "Nivel de Entrada" },
]

const LOCATION_TYPES = [
  { value: "remote", label: "Remoto" },
  { value: "hybrid", label: "Híbrido" },
  { value: "onsite", label: "Presencial" },
]

const POPULAR_LOCATIONS = [
  "Madrid",
  "Barcelona",
  "Valencia",
  "Sevilla",
  "Bilbao",
  "Málaga",
]

export function OpportunityFilters({ onFilterChange, isLoading }: OpportunityFiltersProps) {
  const [filters, setFilters] = useState<FiltersState>({
    search: "",
    types: [],
    locations: [],
    locationTypes: [],
  })

  const [showAllLocations, setShowAllLocations] = useState(false)

  const updateFilters = (newFilters: Partial<FiltersState>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)
    onFilterChange(updated)
  }

  const toggleArrayFilter = (key: keyof FiltersState, value: string) => {
    const currentArray = filters[key] as string[]
    const newArray = currentArray.includes(value)
      ? currentArray.filter((v) => v !== value)
      : [...currentArray, value]

    updateFilters({ [key]: newArray })
  }

  const clearAllFilters = () => {
    const cleared: FiltersState = {
      search: "",
      types: [],
      locations: [],
      locationTypes: [],
    }
    setFilters(cleared)
    onFilterChange(cleared)
  }

  const hasActiveFilters =
    filters.search ||
    filters.types.length > 0 ||
    filters.locations.length > 0 ||
    filters.locationTypes.length > 0

  const activeFilterCount =
    filters.types.length + filters.locations.length + filters.locationTypes.length

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar oportunidades..."
              value={filters.search}
              onChange={(e) => updateFilters({ search: e.target.value })}
              className="pl-10 pr-10"
              disabled={isLoading}
            />
            {filters.search && (
              <button
                onClick={() => updateFilters({ search: "" })}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Active Filters & Clear */}
      {hasActiveFilters && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">
              {activeFilterCount} {activeFilterCount === 1 ? "filtro activo" : "filtros activos"}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-destructive hover:text-destructive"
          >
            Limpiar todo
          </Button>
        </div>
      )}

      {/* Opportunity Type Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Tipo de Oportunidad</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {OPPORTUNITY_TYPES.map((type) => (
            <div key={type.value} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type.value}`}
                checked={filters.types.includes(type.value)}
                onCheckedChange={() => toggleArrayFilter("types", type.value)}
                disabled={isLoading}
              />
              <label
                htmlFor={`type-${type.value}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {type.label}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Location Type Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Modalidad</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {LOCATION_TYPES.map((locType) => (
            <div key={locType.value} className="flex items-center space-x-2">
              <Checkbox
                id={`location-type-${locType.value}`}
                checked={filters.locationTypes.includes(locType.value)}
                onCheckedChange={() => toggleArrayFilter("locationTypes", locType.value)}
                disabled={isLoading}
              />
              <label
                htmlFor={`location-type-${locType.value}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {locType.label}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Location Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Ubicación</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {POPULAR_LOCATIONS.slice(0, showAllLocations ? undefined : 4).map((location) => (
            <div key={location} className="flex items-center space-x-2">
              <Checkbox
                id={`location-${location}`}
                checked={filters.locations.includes(location)}
                onCheckedChange={() => toggleArrayFilter("locations", location)}
                disabled={isLoading}
              />
              <label
                htmlFor={`location-${location}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {location}
              </label>
            </div>
          ))}

          {!showAllLocations && POPULAR_LOCATIONS.length > 4 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllLocations(true)}
              className="w-full text-primary"
            >
              Ver más ubicaciones
            </Button>
          )}
          {showAllLocations && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllLocations(false)}
              className="w-full text-primary"
            >
              Ver menos
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Selected Filters Display */}
      {(filters.types.length > 0 ||
        filters.locations.length > 0 ||
        filters.locationTypes.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Filtros Seleccionados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {filters.types.map((type) => {
                const typeLabel = OPPORTUNITY_TYPES.find((t) => t.value === type)?.label
                return (
                  <Badge
                    key={`selected-type-${type}`}
                    variant="secondary"
                    className="pl-2 pr-1"
                  >
                    {typeLabel}
                    <button
                      onClick={() => toggleArrayFilter("types", type)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )
              })}

              {filters.locationTypes.map((locType) => {
                const locTypeLabel = LOCATION_TYPES.find((t) => t.value === locType)?.label
                return (
                  <Badge
                    key={`selected-loctype-${locType}`}
                    variant="secondary"
                    className="pl-2 pr-1"
                  >
                    {locTypeLabel}
                    <button
                      onClick={() => toggleArrayFilter("locationTypes", locType)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )
              })}

              {filters.locations.map((location) => (
                <Badge
                  key={`selected-location-${location}`}
                  variant="secondary"
                  className="pl-2 pr-1"
                >
                  {location}
                  <button
                    onClick={() => toggleArrayFilter("locations", location)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
