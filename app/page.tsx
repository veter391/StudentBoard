"use client"

import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-secondary to-accent py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="mb-6 text-5xl font-bold md:text-6xl">
            Conecta con tu Futuro Profesional
          </h1>
          <p className="mb-8 text-xl md:text-2xl">
            Encuentra prácticas, empleos y oportunidades pensadas para estudiantes
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/auth/registro"
              className="rounded-lg bg-white px-8 py-3 text-lg font-semibold text-primary hover:bg-gray-100"
            >
              Comenzar Gratis
            </Link>
            <Link
              href="/oportunidades"
              className="rounded-lg border-2 border-white px-8 py-3 text-lg font-semibold text-white hover:bg-white hover:text-primary"
            >
              Ver Oportunidades
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            ¿Por qué StudentBoard?
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-md">
              <div className="mb-4 text-4xl">🎓</div>
              <h3 className="mb-2 text-xl font-semibold">Siempre Gratis para Estudiantes</h3>
              <p className="text-gray-600">
                Accede a todas las oportunidades sin pagar un euro. Tu futuro no debería tener precio.
              </p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-md">
              <div className="mb-4 text-4xl">💼</div>
              <h3 className="mb-2 text-xl font-semibold">Oportunidades Verificadas</h3>
              <p className="text-gray-600">
                Solo empresas reales con oportunidades reales. Prácticas, empleos y becas pensadas para ti.
              </p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-md">
              <div className="mb-4 text-4xl">🚀</div>
              <h3 className="mb-2 text-xl font-semibold">Aplicación Sencilla</h3>
              <p className="text-gray-600">
                Un clic para aplicar. Sube tu CV una vez y aplica a múltiples oportunidades al instante.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Comienza tu Carrera Hoy</h2>
          <p className="mb-8 text-xl text-gray-600">
            Únete a miles de estudiantes que ya encontraron su oportunidad
          </p>
          <Link
            href="/auth/registro"
            className="inline-block rounded-lg bg-gradient-to-r from-primary to-secondary px-8 py-3 text-lg font-semibold text-white hover:opacity-90"
          >
            Crear Cuenta Gratis
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
