import { CheckCircle, XCircle, X } from 'lucide-react'

export default function Toast({ message, type = 'success', onClose }) {
  const isSuccess = type === 'success'

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-in">
      <div className={`flex items-start gap-3 px-4 py-3.5 rounded-2xl shadow-xl border max-w-sm
        ${isSuccess
          ? 'bg-white border-emerald-100 shadow-emerald-100/50'
          : 'bg-white border-red-100 shadow-red-100/50'
        }`}>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0
          ${isSuccess ? 'bg-emerald-100' : 'bg-red-100'}`}>
          {isSuccess
            ? <CheckCircle className="w-4 h-4 text-emerald-600" />
            : <XCircle className="w-4 h-4 text-red-500" />
          }
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold ${isSuccess ? 'text-slate-800' : 'text-red-700'}`}>
            {isSuccess ? 'Éxito' : 'Error'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{message}</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
