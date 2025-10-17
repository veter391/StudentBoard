import { LoginForm } from "@/components/auth/LoginForm"
import Link from "next/link"
import Image from "next/image"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.jpg"
                alt="StudentBoard"
                width={120}
                height={40}
                className="mx-auto"
              />
            </Link>
          </div>
          <LoginForm />
        </div>
      </div>

      {/* Right Side - Image/Branding */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-primary to-secondary items-center justify-center p-8">
        <div className="max-w-md text-white space-y-6">
          <h2 className="text-4xl font-bold">
            Conecta con tu futuro profesional
          </h2>
          <p className="text-lg opacity-90">
            Accede a miles de oportunidades de prácticas, empleos y becas pensadas para estudiantes como tú.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                ✓
              </div>
              <p>Totalmente gratis para estudiantes</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                ✓
              </div>
              <p>Miles de oportunidades verificadas</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                ✓
              </div>
              <p>Proceso de aplicación simplificado</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
