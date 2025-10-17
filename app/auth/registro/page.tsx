import { RegisterForm } from "@/components/auth/RegisterForm"
import Link from "next/link"
import Image from "next/image"

export default function RegisterPage() {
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
  )
}
