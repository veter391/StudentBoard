"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/hooks/useAuth"
import { Spinner } from "@/components/ui/spinner"

interface ProtectedRouteProps {
  children: React.ReactNode
  requireAuth?: boolean
  requireRole?: "student" | "company"
  redirectTo?: string
}

export function ProtectedRoute({
  children,
  requireAuth = true,
  requireRole,
  redirectTo = "/auth/login",
}: ProtectedRouteProps) {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return

    // Redirect if authentication is required but user is not authenticated
    if (requireAuth && !isAuthenticated) {
      router.push(redirectTo)
      return
    }

    // Redirect if specific role is required but user has different role
    if (requireRole && user?.role !== requireRole) {
      // Redirect to appropriate dashboard
      if (user?.role === "student") {
        router.push("/dashboard")
      } else if (user?.role === "company") {
        router.push("/dashboard/company")
      } else {
        router.push("/")
      }
    }
  }, [loading, isAuthenticated, user, requireAuth, requireRole, router, redirectTo])

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Spinner size="lg" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  // Don't render children if auth requirements not met
  if (requireAuth && !isAuthenticated) {
    return null
  }

  if (requireRole && user?.role !== requireRole) {
    return null
  }

  return <>{children}</>
}
