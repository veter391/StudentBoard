import { Navbar } from "@/components/shared/Navbar"
import { Spinner } from "@/components/ui/spinner"

export default function DashboardLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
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
