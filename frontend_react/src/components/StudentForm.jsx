import { useState } from 'react'
import { UserPlus, User, Hash, Loader2 } from 'lucide-react'

export default function StudentForm({ onRegistrar }) {
  const [nombre, setNombre] = useState('')
  const [nota, setNota] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!nombre.trim()) e.nombre = 'El nombre es requerido'
    const n = parseFloat(nota)
    if (!nota) e.nota = 'La nota es requerida'
    else if (isNaN(n) || n < 0 || n > 5) e.nota = 'Debe estar entre 0.0 y 5.0'
    return e
  }

  // Evento: clic en "Registrar"
  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    try {
      await onRegistrar(nombre.trim(), parseFloat(nota))
      setNombre('')
      setNota('')
    } catch {
      // el error ya fue manejado por el padre (toast de error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center">
          <UserPlus className="w-4 h-4 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-800">Registrar estudiante</h2>
          <p className="text-xs text-slate-400">Completa los campos para agregar</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nombre */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
            Nombre completo
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={nombre}
              onChange={(e) => { setNombre(e.target.value); setErrors(p => ({ ...p, nombre: '' })) }}
              placeholder="Ej: Juan García"
              className={`input-field pl-10 ${errors.nombre ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
          </div>
          {errors.nombre && <p className="text-xs text-red-500 mt-1">{errors.nombre}</p>}
        </div>

        {/* Nota */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
            Nota final (0.0 – 5.0)
          </label>
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={nota}
              onChange={(e) => { setNota(e.target.value); setErrors(p => ({ ...p, nota: '' })) }}
              placeholder="Ej: 4.2"
              className={`input-field pl-10 ${errors.nota ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
          </div>
          {errors.nota && <p className="text-xs text-red-500 mt-1">{errors.nota}</p>}
          {nota && !errors.nota && (
            <div className="mt-2"><NotePreview nota={parseFloat(nota)} /></div>
          )}
        </div>

        {/* Botón Registrar — Evento 1 */}
        <button type="submit" className="btn-primary mt-2" disabled={loading}>
          {loading
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Registrando...</>
            : <><UserPlus className="w-4 h-4" /> Registrar estudiante</>
          }
        </button>
      </form>

      {/* Leyenda */}
      <div className="mt-5 pt-4 border-t border-slate-100 space-y-1.5">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Escala de notas</p>
        {[
          { range: '0.0 – 2.9', label: 'Reprobado',    color: 'bg-red-100 text-red-600' },
          { range: '3.0 – 4.4', label: 'Aprobado',     color: 'bg-emerald-100 text-emerald-700' },
          { range: '4.5 – 5.0', label: 'Destacado ⭐', color: 'bg-amber-100 text-amber-700' },
        ].map(({ range, label, color }) => (
          <div key={range} className="flex items-center justify-between">
            <span className="text-xs text-slate-400">{range}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function NotePreview({ nota }) {
  if (isNaN(nota)) return null
  if (nota >= 4.5) return <div className="flex items-center gap-2 text-xs"><span className="badge-destacado">⭐ Destacado</span><span className="text-slate-400">Nota excelente</span></div>
  if (nota >= 3.0) return <div className="flex items-center gap-2 text-xs"><span className="badge-aprobado">✓ Aprobado</span><span className="text-slate-400">Nota suficiente</span></div>
  return <div className="flex items-center gap-2 text-xs"><span className="badge-reprobado">✗ Reprobado</span><span className="text-slate-400">Nota insuficiente</span></div>
}
