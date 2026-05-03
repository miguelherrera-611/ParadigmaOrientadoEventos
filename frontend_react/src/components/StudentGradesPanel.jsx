import { useState, useEffect } from 'react'
import { X, Plus, Calculator, Loader2, Hash } from 'lucide-react'
import { obtenerNotasEstudiante, agregarNotaEstudiante, calcularPromedioEstudiante } from '../services/api'

export default function StudentGradesPanel({ student, onCerrar }) {
  const [notas, setNotas]           = useState([])
  const [nuevaNota, setNuevaNota]   = useState('')
  const [promedio, setPromedio]     = useState(null)
  const [loadingNotas, setLoadingNotas]   = useState(true)
  const [loadingAgregar, setLoadingAgregar] = useState(false)
  const [loadingProm, setLoadingProm]   = useState(false)
  const [error, setError]           = useState('')

  // Cargar notas del estudiante al abrirse el panel
  useEffect(() => {
    setPromedio(null)
    setNuevaNota('')
    setError('')
    setLoadingNotas(true)
    obtenerNotasEstudiante(student.id)
      .then(d => setNotas(d.notas))
      .catch(() => setNotas([student.nota]))
      .finally(() => setLoadingNotas(false))
  }, [student.id])

  // Evento: agregar nota
  const handleAgregarNota = async () => {
    const n = parseFloat(nuevaNota)
    if (isNaN(n) || n < 0 || n > 5) { setError('Nota inválida (0.0 – 5.0)'); return }
    setError('')
    setLoadingAgregar(true)
    try {
      const d = await agregarNotaEstudiante(student.id, n)
      setNotas(d.notas)
      setNuevaNota('')
      setPromedio(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoadingAgregar(false)
    }
  }

  // Evento: calcular promedio del estudiante
  const handleCalcularPromedio = async () => {
    setLoadingProm(true)
    setPromedio(null)
    try {
      const d = await calcularPromedioEstudiante(student.id)
      setPromedio(d)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoadingProm(false)
    }
  }

  const isDestacado = Boolean(student.mencion)
  const initial     = student.nombre?.charAt(0)?.toUpperCase() || '?'
  const avatarGrad  = isDestacado ? 'from-amber-400 to-orange-500'
                    : student.nota >= 3 ? 'from-emerald-400 to-teal-500'
                    : 'from-red-400 to-rose-500'

  return (
    <div className="card border-2 border-indigo-100 p-5 animate-scale-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${avatarGrad} flex items-center justify-center text-lg font-black text-white shadow-sm`}>
            {initial}
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Notas de</p>
            <h3 className="text-base font-black text-slate-800">{student.nombre}</h3>
          </div>
        </div>
        <button
          onClick={onCerrar}
          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
          <X className="w-3.5 h-3.5 text-slate-500" />
        </button>
      </div>

      {/* Lista de notas actuales */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
          Notas registradas ({notas.length})
        </p>
        {loadingNotas ? (
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Loader2 className="w-4 h-4 animate-spin" /> Cargando...
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {notas.map((n, i) => (
              <span
                key={i}
                className={`inline-flex items-center px-3 py-1 rounded-xl text-sm font-bold
                  ${n >= 4.5 ? 'bg-amber-100 text-amber-700'
                  : n >= 3.0 ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-red-100 text-red-600'}`}
              >
                <span className="text-xs font-medium opacity-60 mr-1">Nota {i+1}</span>
                {n.toFixed(1)}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Agregar nueva nota */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
          Agregar nueva nota
        </p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={nuevaNota}
              onChange={(e) => { setNuevaNota(e.target.value); setError('') }}
              onKeyDown={(e) => e.key === 'Enter' && handleAgregarNota()}
              placeholder="0.0 – 5.0"
              className="input-field pl-8 py-2 text-sm"
            />
          </div>
          <button
            onClick={handleAgregarNota}
            disabled={loadingAgregar || !nuevaNota}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm
                       flex items-center gap-1.5 transition-all active:scale-95
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loadingAgregar
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : <><Plus className="w-4 h-4" /> Agregar</>
            }
          </button>
        </div>
        {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
      </div>

      {/* Botón Calcular Promedio del estudiante */}
      <button
        onClick={handleCalcularPromedio}
        disabled={loadingProm || notas.length === 0}
        className="w-full py-2.5 px-4 rounded-xl border-2 border-violet-200 text-violet-700 font-semibold text-sm
                   hover:bg-violet-50 hover:border-violet-400 active:scale-95
                   transition-all duration-200 flex items-center justify-center gap-2
                   disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loadingProm
          ? <><Loader2 className="w-4 h-4 animate-spin" /> Calculando...</>
          : <><Calculator className="w-4 h-4" /> Calcular promedio de {student.nombre.split(' ')[0]}</>
        }
      </button>

      {/* Resultado del promedio del estudiante */}
      {promedio && (
        <div className={`mt-3 rounded-xl p-4 text-center animate-scale-in border
          ${promedio.aprobado
            ? 'bg-emerald-50 border-emerald-200'
            : 'bg-red-50 border-red-200'}`}>
          <p className="text-xs font-semibold uppercase tracking-wide mb-1
            text-slate-500">
            Promedio de {student.nombre.split(' ')[0]}
          </p>
          <p className={`text-4xl font-black ${promedio.aprobado ? 'text-emerald-600' : 'text-red-500'}`}>
            {promedio.promedio.toFixed(2)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Basado en {promedio.total} nota{promedio.total !== 1 ? 's' : ''}
          </p>
          <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700
                ${promedio.aprobado ? 'bg-gradient-to-r from-emerald-400 to-teal-500' : 'bg-gradient-to-r from-red-400 to-rose-500'}`}
              style={{ width: `${(promedio.promedio / 5) * 100}%` }}
            />
          </div>
          <span className={`inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full
            ${promedio.aprobado ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
            {promedio.aprobado ? '✓ Aprobado' : '✗ Reprobado'}
          </span>
        </div>
      )}
    </div>
  )
}
