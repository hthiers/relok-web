export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
              Gestión de trabajos
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
              La plataforma de control para tu{" "}
              <span className="text-blue-600">organización</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Centraliza, asigna y realiza seguimiento de tareas en tiempo real.
              Diseñado para organizaciones que necesitan control, visibilidad y
              eficiencia operativa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Solicitar una demo
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#funcionalidades"
                className="inline-flex items-center justify-center border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Conocer más
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {["D", "F", "S"].map((letter, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Utilizado por organizaciones chilenas
              </p>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-4">
              {/* Mock dashboard card */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Panel de control</span>
                <span className="text-xs text-gray-400">Hoy</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Tareas activas", value: "24", color: "bg-blue-50 text-blue-700" },
                  { label: "Completadas", value: "18", color: "bg-green-50 text-green-700" },
                  { label: "Vencidas", value: "3", color: "bg-red-50 text-red-700" },
                ].map((stat) => (
                  <div key={stat.label} className={`${stat.color} rounded-lg p-3`}>
                    <p className="text-xs opacity-70">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Mock task list */}
              <div className="space-y-2 pt-2">
                {[
                  { name: "Revisión de instalación eléctrica", status: "En progreso", color: "bg-yellow-100 text-yellow-700" },
                  { name: "Inspección de calderas", status: "Completada", color: "bg-green-100 text-green-700" },
                  { name: "Mantenimiento preventivo", status: "Pendiente", color: "bg-gray-100 text-gray-600" },
                ].map((task) => (
                  <div key={task.name} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                    <span className="text-xs text-gray-700 truncate max-w-[180px]">{task.name}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${task.color} shrink-0`}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100 rounded-full opacity-60 blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-100 rounded-full opacity-60 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
