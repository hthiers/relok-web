export default function Footer() {
  return (
    <>
      {/* Contact / CTA section */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            ¿Listo para mejorar la gestión de tu organización?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Contáctanos y te mostramos cómo Relok puede adaptarse a las
            necesidades de tu equipo.
          </p>
          <a
            href="mailto:contacto@relok.cl"
            className="inline-flex items-center justify-center bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Solicitar una demo
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Footer bar */}
      <footer className="bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">R</span>
            </div>
            <span className="text-white font-semibold text-sm">Relok</span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Relok. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
