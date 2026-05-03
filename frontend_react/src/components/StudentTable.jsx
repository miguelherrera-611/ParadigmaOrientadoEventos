import { Search, Users, ChevronUp, ChevronDown, Minus } from 'lucide-react'
import StudentGradesPanel from './StudentGradesPanel'

const FILTROS = [
  { key: 'todos',      label: 'Todos' },
  { key: 'aprobados',  label: '✓ Aprobados' },
  { key: 'reprobados', label: '✗ Reprobados' },
  { key: 'destacados', label: '⭐ Destacados' },
]

export default function StudentTable({
  students, loading, busqueda, onBusqueda,
  filtro, onFiltro, onSeleccionarEstudiante, estudianteSeleccionado,
}) {
  return (
    <div className="space-y-4">
      <div className="card flex flex-col animate-fade-in" style={{ minHeight: '420px' }}>
        {/* Toolbar */}
        <div className="p-5 border-b border-slate-100 space-y-3">
          {/* Evento búsqueda */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => onBusqueda(e.target.value)}
              placeholder="Buscar estudiante por nombre..."
              className="input-field pl-9 py-2 text-sm"
            />
          </div>
          <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1 flex-wrap">
            {FILTROS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => onFiltro(key)}
                className={filtro === key ? 'filter-tab-active' : 'filter-tab-inactive'}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          {loading ? (
            <LoadingState />
          ) : students.length === 0 ? (
            <EmptyState busqueda={busqueda} filtro={filtro} />
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-5 py-3">
                    Estudiante
                  </th>
                  <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">
                    Nota inicial
                  </th>
                  <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {students.map((s, i) => (
                  <TableRow
                    key={s.id || i}
                    student={s}
                    isSelected={estudianteSeleccionado?.id === s.id}
                    onClick={() => onSeleccionarEstudiante(s)}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>

        {students.length > 0 && (
          <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5" />
              <span>{students.length} estudiante{students.length !== 1 ? 's' : ''}</span>
            </div>
            <span className="text-indigo-300 italic">Haz clic en un estudiante para gestionar sus notas</span>
          </div>
        )}
      </div>

      {/* Panel de notas — se muestra al seleccionar un estudiante */}
      {estudianteSeleccionado && (
        <StudentGradesPanel
          student={estudianteSeleccionado}
          onCerrar={() => onSeleccionarEstudiante(null)}
        />
      )}
    </div>
  )
}

function TableRow({ student, isSelected, onClick }) {
  const isDestacado = Boolean(student.mencion)
  const isAprobado  = student.estado === 'Aprobado'
  const initial     = student.nombre?.charAt(0)?.toUpperCase() || '?'

  const avatarColor = isDestacado ? 'bg-amber-100 text-amber-700'
                    : isAprobado  ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-red-100 text-red-600'

  const NotaIcon = student.nota >= 4.5 ? ChevronUp : student.nota >= 3.0 ? Minus : ChevronDown
  const notaColor = student.nota >= 4.5 ? 'text-amber-600'
                  : student.nota >= 3.0 ? 'text-emerald-600'
                  : 'text-red-500'

  return (
    <tr
      onClick={onClick}
      className={`cursor-pointer transition-colors duration-100
        ${isSelected
          ? 'bg-indigo-50 border-l-4 border-l-indigo-500'
          : 'hover:bg-slate-50/80 border-l-4 border-l-transparent'
        }`}
    >
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 ${avatarColor}`}>
            {initial}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">{student.nombre}</p>
            {isDestacado && (
              <p className="text-xs text-amber-600 font-medium">⭐ {student.mencion}</p>
            )}
          </div>
        </div>
      </td>
      <td className="px-4 py-3.5 text-center">
        <div className={`inline-flex items-center gap-1 font-bold text-lg ${notaColor}`}>
          <NotaIcon className="w-3.5 h-3.5" />
          {student.nota.toFixed(1)}
        </div>
      </td>
      <td className="px-4 py-3.5 text-center">
        {isDestacado ? (
          <span className="badge-destacado">⭐ Destacado</span>
        ) : isAprobado ? (
          <span className="badge-aprobado">✓ Aprobado</span>
        ) : (
          <span className="badge-reprobado">✗ Reprobado</span>
        )}
      </td>
    </tr>
  )
}

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-8 h-8 rounded-full animate-spin"
           style={{ borderWidth: '3px', borderStyle: 'solid', borderColor: '#e2e8f0', borderTopColor: '#4f46e5' }} />
      <p className="text-sm text-slate-400">Cargando...</p>
    </div>
  )
}

function EmptyState({ busqueda, filtro }) {
  const msgs = {
    reprobados: 'No hay estudiantes reprobados',
    aprobados:  'No hay estudiantes aprobados aún',
    destacados: 'No hay estudiantes destacados (nota ≥ 4.5)',
    todos:      'No hay estudiantes registrados',
  }
  const msg = busqueda ? `Sin resultados para "${busqueda}"` : msgs[filtro] || msgs.todos
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
        <Users className="w-7 h-7 text-slate-400" />
      </div>
      <p className="text-sm font-medium text-slate-500">{msg}</p>
    </div>
  )
}
