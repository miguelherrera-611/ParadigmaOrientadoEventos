import { BarChart2, Award, XCircle, Star } from 'lucide-react'

const RANGOS = [
  { label: '0.0 – 1.9', min: 0,   max: 1.9, color: 'bg-red-500',     text: 'text-red-600' },
  { label: '2.0 – 2.9', min: 2,   max: 2.9, color: 'bg-orange-400',  text: 'text-orange-600' },
  { label: '3.0 – 3.9', min: 3,   max: 3.9, color: 'bg-emerald-400', text: 'text-emerald-600' },
  { label: '4.0 – 4.4', min: 4,   max: 4.4, color: 'bg-teal-500',    text: 'text-teal-600' },
  { label: '4.5 – 5.0', min: 4.5, max: 5.0, color: 'bg-amber-400',   text: 'text-amber-600' },
]

export default function AnalisisPanel({ students }) {
  const total = students.length
  if (total === 0) return null

  const aprobados  = students.filter(s => s.estado === 'Aprobado').length
  const reprobados = total - aprobados
  const destacados = students.filter(s => s.mencion).length
  const pct = (n) => Math.round((n / total) * 100)

  const distribucion = RANGOS.map(r => ({
    ...r,
    count: students.filter(s => s.nota >= r.min && s.nota <= r.max).length,
  }))
  const maxCount = Math.max(...distribucion.map(d => d.count), 1)

  return (
    <div className="card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center">
          <BarChart2 className="w-4 h-4 text-violet-600" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-800">Análisis del grupo</h2>
          <p className="text-xs text-slate-400">{total} estudiante{total !== 1 ? 's' : ''} registrados</p>
        </div>
      </div>

      {/* Ratio aprobados/reprobados */}
      <div className="mb-5">
        <div className="flex justify-between text-xs font-medium mb-1.5">
          <span className="text-emerald-600">✓ Aprobados {pct(aprobados)}%</span>
          <span className="text-red-500">✗ Reprobados {pct(reprobados)}%</span>
        </div>
        <div className="h-3 rounded-full bg-red-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-700"
            style={{ width: `${pct(aprobados)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>{aprobados} aprobados</span>
          <span>{reprobados} reprobados</span>
        </div>
      </div>

      {/* Distribución de notas */}
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
        Distribución de notas
      </p>
      <div className="space-y-2">
        {distribucion.map(({ label, count, color, text }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-xs text-slate-400 w-20 flex-shrink-0">{label}</span>
            <div className="flex-1 h-5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${color} transition-all duration-700`}
                style={{ width: `${(count / maxCount) * 100}%`, minWidth: count > 0 ? '12px' : '0' }}
              />
            </div>
            <span className={`text-xs font-bold w-4 text-right ${count > 0 ? text : 'text-slate-300'}`}>
              {count}
            </span>
          </div>
        ))}
      </div>

      {/* Badges resumen */}
      <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2">
        <SummaryBadge icon={Award} value={aprobados} label="Aprobados" color="text-emerald-600 bg-emerald-50" />
        <SummaryBadge icon={XCircle} value={reprobados} label="Reprobados" color="text-red-500 bg-red-50" />
        <SummaryBadge icon={Star} value={destacados} label="Destacados" color="text-amber-600 bg-amber-50" />
      </div>
    </div>
  )
}

function SummaryBadge({ icon: Icon, value, label, color }) {
  return (
    <div className={`rounded-xl p-3 text-center ${color.split(' ')[1]}`}>
      <Icon className={`w-4 h-4 mx-auto mb-1 ${color.split(' ')[0]}`} />
      <p className={`text-lg font-bold ${color.split(' ')[0]}`}>{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  )
}
