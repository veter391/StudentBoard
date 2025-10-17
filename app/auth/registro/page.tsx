"use client"

import { RegisterForm } from "@/components/auth/RegisterForm"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const dynamic = 'force-dynamic'

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Back Button */}
      <div className="absolute top-4 left-4 z-10">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Volver</span>
          </Link>
        </Button>
      </div>

      <div className="flex-1 flex">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center">
              <Link href="/" className="inline-flex items-center justify-center gap-3 group">
                <Image
                  src="/images/logo.jpg"
                  alt="StudentBoard"
                  width={120}
                  height={40}
                  className="transition-transform group-hover:scale-105"
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  StudentBoard
                </span>
              </Link>
            </div>
            <RegisterForm />
          </div>
        </div>

      {/* Right Side - Image/Branding */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-primary to-secondary items-center justify-center p-8">
        <div className="max-w-md text-white space-y-6">
          <h2 className="text-4xl font-bold">
            Únete a StudentBoard
          </h2>
          <p className="text-lg opacity-90">
            Crea tu cuenta gratis y comienza a explorar oportunidades que impulsarán tu carrera profesional.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                1
              </div>
              <div>
                <p className="font-semibold">Crea tu perfil</p>
                <p className="text-sm opacity-80">Completa tu información en minutos</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                2
              </div>
              <div>
                <p className="font-semibold">Explora oportunidades</p>
                <p className="text-sm opacity-80">Filtra por ubicación, tipo y sector</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                3
              </div>
              <div>
                <p className="font-semibold">Aplica fácilmente</p>
                <p className="text-sm opacity-80">Envía tu candidatura con un clic</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}
