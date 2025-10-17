"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/useAuth"
import { StudentProfileWizard } from "@/components/perfil/StudentProfileWizard"
import { CompanyProfileWizard } from "@/components/perfil/CompanyProfileWizard"
import { Spinner } from "@/components/ui/spinner"
import { useRouter } from "next/navigation"

export default function ProfileSetupPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login")
      } else {
        setChecking(false)
      }
    }
  }, [user, loading, router])

  if (loading || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Spinner size="lg" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <>
      {user.role === "student" && <StudentProfileWizard />}
      {user.role === "company" && <CompanyProfileWizard />}
    </>
  )
}
