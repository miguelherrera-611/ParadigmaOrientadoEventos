import { BookOpen, GraduationCap } from 'lucide-react'

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-violet-900">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600 rounded-full opacity-10 translate-x-1/3 -translate-y-1/3 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400 rounded-full opacity-10 -translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center border border-white/20">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Sistema de Calificaciones
            </h1>
            <p className="text-indigo-300 text-sm font-medium mt-0.5">
              Gestión de notas de estudiantes
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 backdrop-blur">
          <GraduationCap className="w-4 h-4 text-indigo-300" />
          <span className="text-white/80 text-sm font-medium">Panel académico</span>
        </div>
      </div>
    </header>
  )
}
