"use client"

import Link from "next/link"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { FadeIn } from "@/components/ui/fade-in"
import {
  Briefcase,
  Users,
  TrendingUp,
  CheckCircle,
  Sparkles,
  Rocket,
  Target,
  Heart,
  Star,
  Zap,
  Award,
  ArrowRight
} from "lucide-react"

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section - Enhanced */}
      <section className="relative bg-gradient-to-br from-primary via-secondary to-accent py-12 sm:py-16 md:py-24 lg:py-32 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <FadeIn>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-6">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="text-xs sm:text-sm font-medium">Plataforma 100% Gratis para Estudiantes</span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight px-2">
                Tu Futuro Profesional
                <br />
                <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                  Comienza Aquí
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mb-6 sm:mb-8 md:mb-10 text-base sm:text-lg md:text-xl lg:text-2xl opacity-95 max-w-3xl mx-auto px-4">
                Descubre miles de oportunidades de prácticas, empleos y becas
                diseñadas especialmente para estudiantes como tú. <span className="font-semibold">Sin costos ocultos.</span>
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mb-6 sm:mb-8 md:mb-10 px-4">
                <Link
                  href="/auth/registro"
                  className="group relative inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm sm:text-base font-semibold text-primary hover:bg-gray-50 transition-all hover:scale-105 hover:shadow-xl shadow-md"
                >
                  <Rocket className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                  Comenzar Gratis
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/opportunities"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white backdrop-blur-sm bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white hover:text-primary transition-all hover:scale-105"
                >
                  <Target className="h-4 w-4 sm:h-5 sm:w-5" />
                  Ver Oportunidades
                </Link>
              </div>
            </FadeIn>

            {/* Stats Row */}
            <FadeIn delay={400}>
              <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-2xl mx-auto px-4">
                <div className="backdrop-blur-sm bg-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/20 transition-all cursor-pointer">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1">1000+</div>
                  <div className="text-[10px] sm:text-xs md:text-sm opacity-90">Oportunidades</div>
                </div>
                <div className="backdrop-blur-sm bg-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/20 transition-all cursor-pointer">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1">500+</div>
                  <div className="text-[10px] sm:text-xs md:text-sm opacity-90">Empresas</div>
                </div>
                <div className="backdrop-blur-sm bg-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/20 transition-all cursor-pointer">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1">95%</div>
                  <div className="text-[10px] sm:text-xs md:text-sm opacity-90">Satisfacción</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-8 sm:mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4">
                <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-primary" />
                <span className="text-xs sm:text-sm font-semibold">Por qué somos diferentes</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
                Todo lo que Necesitas
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                Una plataforma diseñada pensando en ti y tu futuro
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-6 sm:gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <FadeIn delay={100}>
              <div className="group relative rounded-2xl bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="mb-4 sm:mb-6 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="mb-2 sm:mb-3 text-xl sm:text-2xl font-bold text-gray-900">100% Gratis</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Cero costos para estudiantes. Tu educación es suficientemente cara,
                    encontrar trabajo no debería serlo.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="group relative rounded-2xl bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="mb-4 sm:mb-6 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <Award className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="mb-2 sm:mb-3 text-xl sm:text-2xl font-bold text-gray-900">Verificado y Seguro</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Solo empresas reales. Verificamos cada oportunidad para
                    protegerte de estafas.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="group relative rounded-2xl bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="mb-4 sm:mb-6 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="mb-2 sm:mb-3 text-xl sm:text-2xl font-bold text-gray-900">Súper Rápido</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Aplica en segundos. Sube tu CV una vez y postúlate a
                    múltiples ofertas con un clic.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <div className="group relative rounded-2xl bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="mb-4 sm:mb-6 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="mb-2 sm:mb-3 text-xl sm:text-2xl font-bold text-gray-900">Hecho para Ti</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Diseñado específicamente para estudiantes. Entendemos tus
                    necesidades y desafíos.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="group relative rounded-2xl bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="mb-4 sm:mb-6 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <Users className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="mb-2 sm:mb-3 text-xl sm:text-2xl font-bold text-gray-900">Gran Comunidad</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Miles de estudiantes ya confiaron en nosotros. Únete a la
                    comunidad más grande de España.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="group relative rounded-2xl bg-white p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="mb-4 sm:mb-6 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="mb-2 sm:mb-3 text-xl sm:text-2xl font-bold text-gray-900">Crece Profesionalmente</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    No solo trabajo. Recursos, guías y consejos para impulsar
                    tu carrera desde el día uno.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-8 sm:mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
                Tan Fácil como 1, 2, 3
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                Comienza tu carrera en minutos
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            <FadeIn delay={100}>
              <div className="relative text-center px-4">
                <div className="mx-auto mb-4 sm:mb-5 h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg">
                  1
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">Crea tu Perfil</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Regístrate gratis y completa tu perfil en menos de 5 minutos
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="relative text-center px-4">
                <div className="mx-auto mb-4 sm:mb-5 h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg">
                  2
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">Explora y Aplica</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Descubre oportunidades perfectas para ti y aplica con un clic
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="relative text-center px-4">
                <div className="mx-auto mb-4 sm:mb-5 h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg">
                  3
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">Consigue el Trabajo</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Recibe respuestas y comienza tu carrera profesional
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <Sparkles className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-yellow-300 mx-auto mb-4 sm:mb-6 animate-pulse" />
            <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white px-4">
              ¿Listo para Comenzar?
            </h2>
            <p className="mb-6 sm:mb-8 md:mb-10 text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto px-4">
              Únete a miles de estudiantes que ya están construyendo su futuro.
              Es gratis, rápido y sin compromisos.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Link
                href="/auth/registro"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-bold text-primary hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
              >
                <Rocket className="h-4 w-4 group-hover:translate-y-[-4px] transition-transform" />
                Crear Cuenta Gratis
              </Link>
              <Link
                href="/opportunities"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white backdrop-blur-sm bg-white/10 px-6 py-3 text-base font-bold text-white hover:bg-white hover:text-primary transition-all hover:scale-105"
              >
                Ver Oportunidades
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  )
}
