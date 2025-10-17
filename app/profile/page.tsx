"use client"

import { useEffect } from "react"
import { useAuth } from "@/lib/hooks/useAuth"
import { useRouter } from "next/navigation"
import { Spinner } from "@/components/ui/spinner"

export default function ProfilePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login")
      } else if (user.role === "student") {
        // Check if student has profile
        if (!user.student_profile) {
          router.push("/profile/configurar")
        } else {
          // Redirect to dashboard for now, or show profile view
          router.push("/dashboard")
        }
      } else if (user.role === "company") {
        // Check if company has profile
        if (!user.company_profile) {
          router.push("/profile/configurar")
        } else {
          // Redirect to company dashboard for now, or show profile view
          router.push("/dashboard/company")
        }
      }
    }
  }, [user, loading, router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <Spinner size="lg" />
        <p className="text-gray-600">Cargando perfil...</p>
      </div>
    </div>
  )
}
