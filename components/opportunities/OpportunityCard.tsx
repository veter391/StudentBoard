"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, MapPin, Clock, Bookmark, BookmarkCheck, Briefcase } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import { useState } from "react"

interface OpportunityCardProps {
  id: string
  title: string
  company: string
  companyLogo?: string
  location: string
  locationType: "remote" | "onsite" | "hybrid"
  type: "internship" | "part-time" | "entry-level"
  description: string
  deadline?: string
  postedAt: string
  isSaved?: boolean
  onSave?: (id: string) => void
  onUnsave?: (id: string) => void
}

const typeLabels = {
  internship: "Prácticas",
  "part-time": "Tiempo Parcial",
  "entry-level": "Nivel de Entrada",
}

const locationTypeLabels = {
  remote: "Remoto",
  onsite: "Presencial",
  hybrid: "Híbrido",
}

const typeColors = {
  internship: "bg-blue-100 text-blue-700 border-blue-200",
  "part-time": "bg-purple-100 text-purple-700 border-purple-200",
  "entry-level": "bg-green-100 text-green-700 border-green-200",
}

export function OpportunityCard({
  id,
  title,
  company,
  companyLogo,
  location,
  locationType,
  type,
  description,
  deadline,
  postedAt,
  isSaved = false,
  onSave,
  onUnsave,
}: OpportunityCardProps) {
  const [saved, setSaved] = useState(isSaved)
  const [isLoading, setIsLoading] = useState(false)

  const handleSaveToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setIsLoading(true)
    try {
      if (saved) {
        onUnsave?.(id)
      } else {
        onSave?.(id)
      }
      setSaved(!saved)
    } finally {
      setIsLoading(false)
    }
  }

  const timeAgo = formatDistanceToNow(new Date(postedAt), {
    addSuffix: true,
    locale: es,
  })

  return (
    <Link href={`/opportunities/${id}`}>
      <Card className="h-full hover:shadow-lg transition-all duration-300 hover:border-primary/50 cursor-pointer group">
        <CardHeader className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              {companyLogo ? (
                <div className="h-12 w-12 rounded-lg overflow-hidden border bg-white flex-shrink-0">
                  <Image
                    src={companyLogo}
                    alt={company}
                    width={48}
                    height={48}
                    className="object-contain p-1"
                  />
                </div>
              ) : (
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-1">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  {company}
                </p>
              </div>
            </div>

            <button
              onClick={handleSaveToggle}
              disabled={isLoading}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
              aria-label={saved ? "Quitar de guardados" : "Guardar oportunidad"}
            >
              {saved ? (
                <BookmarkCheck className="h-5 w-5 text-primary fill-primary" />
              ) : (
                <Bookmark className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors" />
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge className={typeColors[type]} variant="secondary">
              <Briefcase className="h-3 w-3 mr-1" />
              {typeLabels[type]}
            </Badge>
            <Badge variant="outline" className="border-gray-300">
              <MapPin className="h-3 w-3 mr-1" />
              {locationTypeLabels[locationType]}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <p className="text-sm text-gray-600 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
            {deadline && (
              <div className="flex items-center gap-1 text-orange-600">
                <Clock className="h-4 w-4" />
                <span>Cierra {formatDistanceToNow(new Date(deadline), { locale: es })}</span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="border-t pt-4">
          <div className="flex items-center justify-between w-full">
            <span className="text-xs text-gray-500">
              Publicado {timeAgo}
            </span>
            <Button
              size="sm"
              variant="ghost"
              className="text-primary hover:text-primary hover:bg-primary/10"
              onClick={(e) => {
                e.preventDefault()
                // Link will handle navigation
              }}
            >
              Ver detalles →
            </Button>
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}
