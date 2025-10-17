import { Navbar } from "@/components/shared/Navbar"
import { Spinner } from "@/components/ui/spinner"

export default function OpportunitiesLoading() {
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
