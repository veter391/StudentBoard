import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import { Shield, Lock, Eye, Database, UserCheck, Globe } from "lucide-react"

export const metadata = {
  title: "Política de Privacidad | StudentBoard",
  description: "Política de privacidad y protección de datos de StudentBoard",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Política de Privacidad</h1>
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
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Introducción</h2>
                <p className="text-gray-700 leading-relaxed">
                  En StudentBoard, nos tomamos muy en serio la privacidad de nuestros usuarios. Esta Política de
                  Privacidad describe cómo recopilamos, usamos, compartimos y protegemos tu información personal
                  cuando utilizas nuestra plataforma. Cumplimos con el Reglamento General de Protección de Datos
                  (RGPD) de la Unión Europea y otras leyes aplicables de protección de datos.
                </p>
              </div>
            </div>
          </section>

          {/* Information We Collect */}
          <section>
            <div className="flex items-start gap-3 mb-4">
              <Database className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">1. Información que Recopilamos</h2>

                <div className="space-y-4 text-gray-700">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">Información que nos proporcionas:</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong>Estudiantes:</strong> Nombre, email, teléfono, universidad, grado académico, CV, foto de perfil, habilidades, experiencia</li>
                      <li><strong>Empresas:</strong> Nombre de la empresa, CIF, email corporativo, teléfono, sector, sitio web, logo, información de contacto</li>
                      <li><strong>Aplicaciones:</strong> Cartas de presentación, respuestas a preguntas, documentos adjuntos</li>
                      <li><strong>Comunicaciones:</strong> Mensajes entre estudiantes y empresas a través de la plataforma</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">Información recopilada automáticamente:</h3>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Dirección IP y datos de ubicación general</li>
                      <li>Tipo de navegador y dispositivo</li>
                      <li>Páginas visitadas y tiempo de uso</li>
                      <li>Cookies y tecnologías similares</li>
                      <li>Registros de actividad en la plataforma</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section>
            <div className="flex items-start gap-3 mb-4">
              <Eye className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">2. Cómo Usamos tu Información</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">Utilizamos tu información para:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Crear y gestionar tu cuenta</li>
                    <li>Conectar estudiantes con oportunidades relevantes</li>
                    <li>Facilitar el proceso de aplicación y selección</li>
                    <li>Enviar notificaciones sobre tu cuenta y actividad</li>
                    <li>Mejorar nuestros servicios y desarrollar nuevas funcionalidades</li>
                    <li>Prevenir fraude y garantizar la seguridad de la plataforma</li>
                    <li>Cumplir con obligaciones legales</li>
                    <li>Enviar comunicaciones de marketing (con tu consentimiento)</li>
                    <li>Analizar el uso de la plataforma mediante estadísticas agregadas</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Legal Basis */}
          <section className="bg-blue-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">3. Base Legal del Tratamiento (RGPD)</h2>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">Procesamos tu información personal bajo las siguientes bases legales:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Ejecución de contrato:</strong> Para proporcionar los servicios que has solicitado</li>
                <li><strong>Consentimiento:</strong> Para comunicaciones de marketing y uso de cookies no esenciales</li>
                <li><strong>Interés legítimo:</strong> Para mejorar nuestros servicios y prevenir fraude</li>
                <li><strong>Obligación legal:</strong> Para cumplir con requerimientos legales y regulatorios</li>
              </ul>
            </div>
          </section>

          {/* Information Sharing */}
          <section>
            <div className="flex items-start gap-3 mb-4">
              <Globe className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">4. Compartir Información</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">Podemos compartir tu información en las siguientes circunstancias:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Entre estudiantes y empresas:</strong> Tu perfil y aplicaciones son visibles para las empresas cuando aplicas</li>
                    <li><strong>Proveedores de servicios:</strong> Compartimos datos con proveedores de confianza (alojamiento, email, análisis) bajo acuerdos de confidencialidad</li>
                    <li><strong>Cumplimiento legal:</strong> Cuando sea requerido por ley o para proteger derechos legales</li>
                    <li><strong>Transferencias empresariales:</strong> En caso de fusión, adquisición o venta de activos</li>
                    <li><strong>Con tu consentimiento:</strong> En cualquier otra situación con tu autorización explícita</li>
                  </ul>
                  <p className="leading-relaxed mt-3 font-semibold">
                    Nunca vendemos tu información personal a terceros.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Data Security */}
          <section>
            <div className="flex items-start gap-3 mb-4">
              <Lock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">5. Seguridad de los Datos</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">
                    Implementamos medidas técnicas y organizativas para proteger tu información:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Encriptación SSL/TLS para todas las transmisiones de datos</li>
                    <li>Almacenamiento seguro en servidores protegidos</li>
                    <li>Controles de acceso estrictos y autenticación multifactor</li>
                    <li>Monitoreo continuo de seguridad y auditorías regulares</li>
                    <li>Políticas de respuesta a incidentes de seguridad</li>
                  </ul>
                  <p className="leading-relaxed mt-3">
                    Sin embargo, ningún sistema es 100% seguro. Te recomendamos usar contraseñas fuertes y
                    mantener la confidencialidad de tus credenciales de acceso.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* User Rights */}
          <section className="bg-purple-50 rounded-lg p-6">
            <div className="flex items-start gap-3 mb-4">
              <UserCheck className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">6. Tus Derechos (RGPD)</h2>
                <div className="space-y-3 text-gray-700">
                  <p className="leading-relaxed">Como usuario, tienes los siguientes derechos:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Derecho de acceso:</strong> Solicitar una copia de tus datos personales</li>
                    <li><strong>Derecho de rectificación:</strong> Corregir datos inexactos o incompletos</li>
                    <li><strong>Derecho de supresión:</strong> Solicitar la eliminación de tus datos (&quot;derecho al olvido&quot;)</li>
                    <li><strong>Derecho de portabilidad:</strong> Recibir tus datos en formato estructurado y transferirlos</li>
                    <li><strong>Derecho de oposición:</strong> Oponerte al procesamiento de tus datos</li>
                    <li><strong>Derecho de limitación:</strong> Solicitar la limitación del tratamiento</li>
                    <li><strong>Retirar consentimiento:</strong> Retirar tu consentimiento en cualquier momento</li>
                  </ul>
                  <p className="leading-relaxed mt-3">
                    Para ejercer estos derechos, contacta con nosotros en <strong>privacy@studentboard.es</strong>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Data Retention */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">7. Retención de Datos</h2>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">Conservamos tu información personal durante:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Cuentas activas:</strong> Mientras tu cuenta esté activa</li>
                <li><strong>Después de eliminación:</strong> 30 días en copia de seguridad, luego eliminación permanente</li>
                <li><strong>Requisitos legales:</strong> Períodos más largos si es requerido por ley (facturas, registros fiscales, etc.)</li>
                <li><strong>Datos anonimizados:</strong> Podemos conservar datos estadísticos agregados indefinidamente</li>
              </ul>
            </div>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">8. Cookies y Tecnologías Similares</h2>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">Utilizamos cookies y tecnologías similares para:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Cookies esenciales:</strong> Necesarias para el funcionamiento básico (sesión, autenticación)</li>
                <li><strong>Cookies de rendimiento:</strong> Analizar el uso de la plataforma y mejorar el servicio</li>
                <li><strong>Cookies de funcionalidad:</strong> Recordar tus preferencias y configuraciones</li>
                <li><strong>Cookies de marketing:</strong> Personalizar contenido y anuncios (requiere consentimiento)</li>
              </ul>
              <p className="leading-relaxed mt-3">
                Puedes gestionar tus preferencias de cookies en la configuración de tu navegador.
              </p>
            </div>
          </section>

          {/* International Transfers */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">9. Transferencias Internacionales</h2>
            <p className="text-gray-700 leading-relaxed">
              Nuestros servidores están ubicados en la Unión Europea. Si transferimos datos fuera del EEE,
              implementamos salvaguardas apropiadas como Cláusulas Contractuales Estándar (SCC) aprobadas
              por la Comisión Europea para garantizar un nivel adecuado de protección.
            </p>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">10. Privacidad de Menores</h2>
            <p className="text-gray-700 leading-relaxed">
              StudentBoard está destinado a usuarios mayores de 16 años. No recopilamos intencionalmente
              información de menores de 16 años. Si descubrimos que hemos recopilado datos de un menor,
              eliminaremos esa información de inmediato. Si eres padre o tutor y crees que tu hijo nos ha
              proporcionado información, por favor contáctanos.
            </p>
          </section>

          {/* Third-Party Links */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">11. Enlaces a Terceros</h2>
            <p className="text-gray-700 leading-relaxed">
              Nuestra plataforma puede contener enlaces a sitios web de terceros. No somos responsables de
              las prácticas de privacidad de estos sitios. Te recomendamos leer las políticas de privacidad
              de cualquier sitio web que visites.
            </p>
          </section>

          {/* Changes to Policy */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">12. Cambios a esta Política</h2>
            <p className="text-gray-700 leading-relaxed">
              Podemos actualizar esta Política de Privacidad periódicamente. Te notificaremos sobre cambios
              significativos por correo electrónico o mediante un aviso destacado en la plataforma. La fecha
              de &quot;Última actualización&quot; en la parte superior indica cuándo se revisó por última vez esta política.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">13. Contacto y Delegado de Protección de Datos</h2>
            <div className="space-y-3 text-gray-700">
              <p className="leading-relaxed">
                Si tienes preguntas sobre esta Política de Privacidad o sobre cómo tratamos tus datos personales:
              </p>
              <div className="mt-4 space-y-2">
                <p><strong>Email de Privacidad:</strong> privacy@studentboard.es</p>
                <p><strong>Delegado de Protección de Datos (DPO):</strong> dpo@studentboard.es</p>
                <p><strong>Dirección:</strong> StudentBoard, Madrid, España</p>
              </div>
              <p className="leading-relaxed mt-4">
                También tienes derecho a presentar una reclamación ante la Agencia Española de Protección
                de Datos (AEPD) si consideras que el tratamiento de tus datos no cumple con la normativa.
              </p>
            </div>
          </section>

          {/* Acknowledgment */}
          <section className="border-t pt-6">
            <p className="text-sm text-gray-600 italic">
              Al usar StudentBoard, confirmas que has leído y comprendido esta Política de Privacidad y
              consientes el tratamiento de tus datos personales según lo descrito aquí y en nuestros
              Términos de Uso.
            </p>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  )
}
