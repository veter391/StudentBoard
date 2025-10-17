"use client"

import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { FadeIn } from "@/components/ui/fade-in"
import { Target, Heart, Users, Rocket, Award, Sparkles } from "lucide-react"
import Link from "next/link"

export const dynamic = 'force-dynamic'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-secondary to-accent py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <FadeIn>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">Nuestra Historia</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Sobre StudentBoard
              </h1>
              <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
                Conectamos estudiantes con su futuro profesional, porque creemos que
                <span className="font-bold"> toda oportunidad debe ser accesible</span>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 mb-6">
                  <Target className="h-4 w-4" />
                  <span className="text-sm font-semibold">Nuestra Misión</span>
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Democratizar el Acceso al Empleo
                </h2>
                <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                  En StudentBoard, creemos que cada estudiante merece tener acceso a oportunidades
                  profesionales sin barreras económicas. Por eso, nuestra plataforma es y siempre será
                  <strong> 100% gratuita para estudiantes</strong>.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Trabajamos cada día para construir un puente entre el talento joven y las empresas
                  que buscan ese talento, eliminando las fricciones del proceso tradicional de búsqueda
                  de empleo.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Para Estudiantes</h3>
                      <p className="text-gray-600">
                        Encuentra prácticas, empleos y becas que impulsen tu carrera profesional
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Rocket className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Para Empresas</h3>
                      <p className="text-gray-600">
                        Conecta con el mejor talento joven y construye equipos excepcionales
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Para la Sociedad</h3>
                      <p className="text-gray-600">
                        Reducimos la brecha entre formación y empleo, mejorando la empleabilidad juvenil
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Nuestros Valores
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Los principios que guían cada decisión que tomamos
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={100}>
              <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mb-6">
                  <Heart className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Accesibilidad</h3>
                <p className="text-gray-600 leading-relaxed">
                  El empleo debe ser accesible para todos. Sin costos, sin barreras, sin discriminación.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-6">
                  <Award className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Calidad</h3>
                <p className="text-gray-600 leading-relaxed">
                  Solo empresas verificadas. Solo oportunidades reales. Tu tiempo es valioso.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mb-6">
                  <Rocket className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Innovación</h3>
                <p className="text-gray-600 leading-relaxed">
                  Mejoramos constantemente para ofrecerte la mejor experiencia de búsqueda de empleo.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                StudentBoard en Números
              </h2>
              <p className="text-xl text-gray-600">
                El impacto que estamos generando juntos
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-4 gap-8">
            <FadeIn delay={100}>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">1000+</div>
                <div className="text-lg text-gray-600">Oportunidades Publicadas</div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="text-center">
                <div className="text-5xl font-bold text-secondary mb-2">500+</div>
                <div className="text-lg text-gray-600">Empresas Registradas</div>
              </div>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2">5000+</div>
                <div className="text-lg text-gray-600">Estudiantes Activos</div>
              </div>
            </FadeIn>

            <FadeIn delay={400}>
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600 mb-2">95%</div>
                <div className="text-lg text-gray-600">Satisfacción General</div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Listo para Comenzar?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Únete a nuestra comunidad y empieza a construir tu futuro profesional hoy mismo
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/registro"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-bold text-primary hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
              >
                <Rocket className="h-5 w-5" />
                Crear Cuenta Gratis
              </Link>
              <Link
                href="/opportunities"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white backdrop-blur-sm bg-white/10 px-8 py-4 text-lg font-bold text-white hover:bg-white hover:text-primary transition-all hover:scale-105"
              >
                Ver Oportunidades
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  )
}
