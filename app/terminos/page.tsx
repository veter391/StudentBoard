import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { FileText, Shield, AlertCircle, CheckCircle } from "lucide-react"

export const metadata = {
  title: "Términos de Uso | StudentBoard",
  description: "Términos y condiciones de uso de StudentBoard",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center">
              <FileText className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Términos de Uso</h1>
              <p className="text-lg text-white/90 mt-2">
                Última actualización: {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">

          {/* Introduction */}
          <section>
            <div className="flex items-start gap-3 mb-4">
              <Shield className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">1. Introducción</h2>
                <p className="text-gray-700 leading-relaxed">
                  Bienvenido a StudentBoard. Estos Términos de Uso rigen tu acceso y uso de nuestra plataforma.
                  Al registrarte y utilizar nuestros servicios, aceptas cumplir con estos términos. Si no estás
                  de acuerdo con alguna parte de estos términos, no debes utilizar StudentBoard.
                </p>
              </div>
            </div>
          </section>

          {/* User Accounts */}
          <section>
            <div className="flex items-start gap-3 mb-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">2. Cuentas de Usuario</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    Para acceder a ciertas funciones de StudentBoard, debes crear una cuenta. Al hacerlo, aceptas:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Proporcionar información precisa, actual y completa durante el registro</li>
                    <li>Mantener la seguridad de tu contraseña y aceptar la responsabilidad de toda actividad bajo tu cuenta</li>
                    <li>Notificarnos inmediatamente sobre cualquier uso no autorizado de tu cuenta</li>
                    <li>No crear más de una cuenta personal</li>
                    <li>No compartir tu cuenta con terceros</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* User Conduct */}
          <section>
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">3. Conducta del Usuario</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">Al utilizar StudentBoard, te comprometes a:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>No publicar contenido falso, engañoso, difamatorio o ilegal</li>
                    <li>No usar la plataforma para spam o actividades no autorizadas</li>
                    <li>No intentar obtener acceso no autorizado a sistemas o cuentas</li>
                    <li>No interferir con el funcionamiento normal de la plataforma</li>
                    <li>Respetar los derechos de propiedad intelectual de otros</li>
                    <li>Mantener interacciones profesionales y respetuosas con otros usuarios</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* For Students */}
          <section>
            <div className="bg-blue-50 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">4. Para Estudiantes</h2>
              <div className="space-y-3 text-gray-700">
                <p className="leading-relaxed">Como estudiante en StudentBoard:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Eres responsable de la veracidad de tu perfil, CV y documentos adjuntos</li>
                  <li>Debes comunicarte de manera profesional con las empresas</li>
                  <li>No puedes utilizar la plataforma para propósitos distintos a la búsqueda de oportunidades profesionales</li>
                  <li>Debes cumplir con los plazos y requisitos establecidos por las empresas</li>
                </ul>
              </div>
            </div>
          </section>

          {/* For Companies */}
          <section>
            <div className="bg-purple-50 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">5. Para Empresas</h2>
              <div className="space-y-3 text-gray-700">
                <p className="leading-relaxed">Como empresa en StudentBoard:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Debes publicar oportunidades reales y legítimas</li>
                  <li>Eres responsable de la descripción precisa de las oportunidades</li>
                  <li>Debes cumplir con todas las leyes laborales aplicables</li>
                  <li>No puedes discriminar a candidatos por motivos ilegales</li>
                  <li>Debes mantener la confidencialidad de la información de los candidatos</li>
                  <li>No puedes utilizar la información de candidatos para fines distintos al proceso de selección</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Content Ownership */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">6. Propiedad del Contenido</h2>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">
                Mantienes todos los derechos sobre el contenido que publicas en StudentBoard. Al publicar contenido,
                nos concedes una licencia mundial, no exclusiva y libre de regalías para usar, reproducir, modificar y
                mostrar dicho contenido con el fin de operar y mejorar la plataforma.
              </p>
              <p className="leading-relaxed">
                StudentBoard y su contenido original (diseño, logos, texto del sitio, etc.) son propiedad exclusiva
                de StudentBoard y están protegidos por las leyes de propiedad intelectual.
              </p>
            </div>
          </section>

          {/* Privacy */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">7. Privacidad</h2>
            <p className="text-gray-700 leading-relaxed">
              Tu privacidad es importante para nosotros. El uso de tu información personal se rige por nuestra{" "}
              <a href="/privacidad" className="text-primary hover:underline font-semibold">
                Política de Privacidad
              </a>
              , que forma parte integral de estos Términos de Uso.
            </p>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">8. Suspensión y Terminación</h2>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">
                Nos reservamos el derecho de suspender o terminar tu cuenta si:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Violas estos Términos de Uso</li>
                <li>Participas en actividades fraudulentas o ilegales</li>
                <li>Tu conducta perjudica a otros usuarios o a la plataforma</li>
              </ul>
              <p className="leading-relaxed mt-3">
                También puedes eliminar tu cuenta en cualquier momento desde la configuración de tu perfil.
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">9. Limitación de Responsabilidad</h2>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">
                StudentBoard actúa como intermediario entre estudiantes y empresas. No somos responsables de:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Las interacciones entre usuarios</li>
                <li>La veracidad del contenido publicado por los usuarios</li>
                <li>El resultado de los procesos de selección</li>
                <li>Pérdidas derivadas del uso de la plataforma</li>
                <li>Interrupciones del servicio o errores técnicos</li>
              </ul>
            </div>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">10. Modificaciones de los Términos</h2>
            <p className="text-gray-700 leading-relaxed">
              Nos reservamos el derecho de modificar estos términos en cualquier momento. Te notificaremos
              sobre cambios significativos por correo electrónico o mediante un aviso en la plataforma.
              Tu uso continuado de StudentBoard después de dichos cambios constituye tu aceptación de los
              nuevos términos.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">11. Ley Aplicable</h2>
            <p className="text-gray-700 leading-relaxed">
              Estos Términos de Uso se rigen por las leyes de España. Cualquier disputa relacionada con
              estos términos se resolverá en los tribunales competentes de España.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">12. Contacto</h2>
            <p className="text-gray-700 leading-relaxed">
              Si tienes preguntas sobre estos Términos de Uso, puedes contactarnos en:
            </p>
            <div className="mt-4 space-y-2 text-gray-700">
              <p><strong>Email:</strong> legal@studentboard.es</p>
              <p><strong>Dirección:</strong> StudentBoard, Madrid, España</p>
            </div>
          </section>

          {/* Acceptance */}
          <section className="border-t pt-6">
            <p className="text-sm text-gray-600 italic">
              Al usar StudentBoard, confirmas que has leído, entendido y aceptado estos Términos de Uso.
              Si no estás de acuerdo con estos términos, debes dejar de usar la plataforma inmediatamente.
            </p>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  )
}
