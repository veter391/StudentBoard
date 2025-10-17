"use client"

import { useEffect, useState } from "react"
import dynamicImport from "next/dynamic"
import { useAuth } from "@/lib/hooks/useAuth"
import { Spinner } from "@/components/ui/spinner"
import { useRouter } from "next/navigation"

export const dynamic = 'force-dynamic'

const StudentProfileWizard = dynamicImport(
  () => import("@/components/profile/StudentProfileWizard").then((mod) => ({ default: mod.StudentProfileWizard })),
  {
    loading: () => (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Spinner size="lg" />
          <p className="text-gray-600">Cargando formulario...</p>
        </div>
      </div>
    ),
    ssr: false
  }
)

const CompanyProfileWizard = dynamicImport(
  () => import("@/components/profile/CompanyProfileWizard").then((mod) => ({ default: mod.CompanyProfileWizard })),
  {
    loading: () => (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Spinner size="lg" />
          <p className="text-gray-600">Cargando formulario...</p>
        </div>
      </div>
    ),
    ssr: false
  }
)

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
