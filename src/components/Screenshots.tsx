import Image from "next/image";

const screens = [
  {
    label: "Panel de control y estadísticas",
    description: "Vista general del rendimiento del equipo con métricas clave en tiempo real.",
    // Replace with: src="/screenshots/dashboard.png"
    placeholder: true,
  },
  {
    label: "Gestión de tareas",
    description: "Lista de tareas con filtros, estados y asignaciones por usuario y área.",
    placeholder: true,
  },
  {
    label: "Reportes y exportaciones",
    description: "Generación de reportes Excel y PDF con selección de columnas y filtros avanzados.",
    placeholder: true,
  },
];

export default function Screenshots() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Demo
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Mira Relok en acción
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Una interfaz limpia y funcional diseñada para que tu equipo adopte la
            herramienta sin fricción desde el primer día.
          </p>
        </div>

        {/* Featured screenshot */}
        <div className="mb-8 rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
          {screens[0].placeholder ? (
            <div className="aspect-video bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center text-blue-400">
              <svg className="w-16 h-16 mb-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="text-sm font-medium opacity-60">{screens[0].label}</p>
              {/* Replace this block with: <Image src="/screenshots/dashboard.png" alt="Panel de control" width={1200} height={675} className="w-full" /> */}
            </div>
          ) : (
            <Image
              src="/screenshots/dashboard.png"
              alt={screens[0].label}
              width={1200}
              height={675}
              className="w-full"
            />
          )}
        </div>

        {/* Two smaller screenshots */}
        <div className="grid md:grid-cols-2 gap-6">
          {screens.slice(1).map((screen) => (
            <div key={screen.label} className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
              {screen.placeholder ? (
                <div className="aspect-video bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col items-center justify-center text-blue-300">
                  <svg className="w-12 h-12 mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm font-medium opacity-60">{screen.label}</p>
                </div>
              ) : (
                <Image
                  src={`/screenshots/${screen.label.toLowerCase().replace(/ /g, "-")}.png`}
                  alt={screen.label}
                  width={800}
                  height={450}
                  className="w-full"
                />
              )}
              <div className="px-4 py-3 bg-white">
                <p className="text-sm font-medium text-gray-900">{screen.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{screen.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
