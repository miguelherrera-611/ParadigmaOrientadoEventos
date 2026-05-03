import { Users, TrendingUp, Trophy, CheckCircle } from 'lucide-react'

const cards = [
  {
    key: 'total',
    filtro: 'todos',
    label: 'Total estudiantes',
    icon: Users,
    gradient: 'from-blue-500 to-cyan-500',
    text: 'text-blue-600',
    ring: 'ring-blue-400',
    format: (v) => v ?? '0',
  },
  {
    key: 'promedio',
    filtro: null,
    label: 'Promedio general',
    icon: TrendingUp,
    gradient: 'from-violet-500 to-purple-600',
    text: 'text-violet-600',
    ring: 'ring-violet-400',
    format: (v) => (v != null ? v.toFixed(2) : '—'),
    sub: () => 'sobre 5.0',
  },
  {
    key: 'mayor_nota',
    filtro: 'destacados',
    label: 'Mayor nota',
    icon: Trophy,
    gradient: 'from-amber-400 to-orange-500',
    text: 'text-amber-600',
    ring: 'ring-amber-400',
    format: (v) => (v ? v.nota.toFixed(1) : '—'),
    sub: (v) => (v ? v.nombre : ''),
  },
  {
    key: 'aprobados',
    filtro: 'aprobados',
    label: 'Aprobados',
    icon: CheckCircle,
    gradient: 'from-emerald-500 to-teal-500',
    text: 'text-emerald-600',
    ring: 'ring-emerald-400',
    format: (v) => v ?? '0',
    sub: (_, stats) =>
      stats.total > 0
        ? `${Math.round((stats.aprobados / stats.total) * 100)}% del total`
        : '',
  },
]

export default function StatsPanel({ stats, filtroActivo, onFiltro }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
      {cards.map(({ key, filtro, label, icon: Icon, gradient, text, ring, format, sub }) => {
        const isActive = filtro && filtroActivo === filtro
        const isClickable = filtro !== null

        return (
          <div
            key={key}
            onClick={() => isClickable && onFiltro && onFiltro(filtro)}
            className={`card p-5 flex items-start gap-4 transition-all duration-200
              ${isClickable ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5' : ''}
              ${isActive ? `ring-2 ${ring} shadow-md -translate-y-0.5` : ''}
            `}
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-sm flex-shrink-0`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
              <p className={`text-2xl font-bold mt-0.5 ${text}`}>
                {format(stats[key], stats)}
              </p>
              {sub && (
                <p className="text-xs text-slate-400 truncate mt-0.5">{sub(stats[key], stats)}</p>
              )}
              {isClickable && (
                <p className="text-xs text-slate-300 mt-1">
                  {isActive ? 'Filtrando ↑' : 'Clic para filtrar'}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
