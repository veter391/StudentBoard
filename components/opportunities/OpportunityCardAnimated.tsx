"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, MapPin, Clock, Briefcase, Bookmark, BookmarkCheck } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import Link from "next/link"
import Image from "next/image"
import { SlideIn } from "@/components/ui/slide-in"

interface OpportunityCardAnimatedProps {
  opportunity: any
  isSaved?: boolean
  onSaveToggle?: () => void
  delay?: number
}

export function OpportunityCardAnimated({
  opportunity,
  isSaved = false,
  onSaveToggle,
  delay = 0
}: OpportunityCardAnimatedProps) {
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
    <SlideIn delay={delay} duration={500}>
      <Card hoverable className="group overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              {opportunity.company_profiles?.logo_url ? (
                <div className="h-12 w-12 rounded-lg overflow-hidden border bg-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={opportunity.company_profiles.logo_url}
                    alt={opportunity.company_profiles.company_name}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain p-1.5"
                  />
                </div>
              ) : (
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <Link href={`/opportunities/${opportunity.id}`}>
                  <h3 className="font-semibold text-base sm:text-lg group-hover:text-primary transition-colors line-clamp-1">
                    {opportunity.title}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                  <Building2 className="h-3.5 w-3.5 flex-shrink-0" />
                  <span className="truncate">
                    {opportunity.company_profiles?.company_name || "Empresa Confidencial"}
                  </span>
                </p>
              </div>
            </div>

            {onSaveToggle && (
              <button
                onClick={(e) => {
                  e.preventDefault()
                  onSaveToggle()
                }}
                className="flex-shrink-0 h-8 w-8 rounded-full hover:bg-accent flex items-center justify-center transition-all hover:scale-110 active:scale-95"
              >
                {isSaved ? (
                  <BookmarkCheck className="h-4 w-4 text-primary fill-primary" />
                ) : (
                  <Bookmark className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                )}
              </button>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200 group-hover:bg-blue-200 transition-colors">
              <Briefcase className="h-3 w-3 mr-1" />
              {typeLabels[opportunity.type]}
            </Badge>
            <Badge variant="outline" className="group-hover:border-primary/50 transition-colors">
              <MapPin className="h-3 w-3 mr-1" />
              {locationTypeLabels[opportunity.location_type]}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {opportunity.description}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground pt-2 border-t">
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              <span>{opportunity.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>
                {formatDistanceToNow(new Date(opportunity.created_at), {
                  addSuffix: true,
                  locale: es,
                })}
              </span>
            </div>
            {opportunity.salary_range && (
              <div className="flex items-center gap-1 text-green-600 font-medium">
                <span>💰 {opportunity.salary_range}</span>
              </div>
            )}
          </div>

          <div className="pt-2">
            <Button asChild className="w-full group-hover:shadow-md transition-shadow">
              <Link href={`/opportunities/${opportunity.id}`}>
                Ver Detalles
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </SlideIn>
  )
}
