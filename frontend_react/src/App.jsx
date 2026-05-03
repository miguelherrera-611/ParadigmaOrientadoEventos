import { useState, useEffect, useCallback, useRef } from 'react'
import * as api from './services/api'
import Header from './components/Header'
import StatsPanel from './components/StatsPanel'
import StudentForm from './components/StudentForm'
import StudentTable from './components/StudentTable'
import AnalisisPanel from './components/AnalisisPanel'
import Toast from './components/Toast'

const TOAST_DURATION = 3500

const fetchPorFiltro = {
  todos:      api.obtenerTodos,
  aprobados:  api.obtenerAprobados,
  reprobados: api.obtenerReprobados,
  destacados: api.obtenerDestacados,
}

export default function App() {
  const [students, setStudents]               = useState([])
  const [allStudents, setAllStudents]         = useState([])
  const [stats, setStats]                     = useState({ total: 0, promedio: null, mayor_nota: null, aprobados: 0 })
  const [loading, setLoading]                 = useState(false)
  const [toast, setToast]                     = useState(null)
  const [filtro, setFiltro]                   = useState('todos')
  const [busqueda, setBusqueda]               = useState('')
  // Estado para el evento "seleccionar estudiante"
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState(null)
  const toastTimer = useRef(null)

  const showToast = useCallback((message, type = 'success') => {
    clearTimeout(toastTimer.current)
    setToast({ message, type })
    toastTimer.current = setTimeout(() => setToast(null), TOAST_DURATION)
  }, [])

  const cargarStats = useCallback(async () => {
    try {
      const [data, todos] = await Promise.all([api.obtenerStats(), api.obtenerTodos()])
      setStats(data)
      setAllStudents(todos)
    } catch (_) {}
  }, [])

  const cargarEstudiantes = useCallback(async () => {
    setLoading(true)
    try {
      let data
      if (busqueda.trim()) {
        data = await api.buscarEstudiante(busqueda)
      } else {
        data = await (fetchPorFiltro[filtro] || api.obtenerTodos)()
      }
      setStudents(data)
    } catch (e) {
      showToast(e.message || 'Error al cargar', 'error')
    } finally {
      setLoading(false)
    }
  }, [busqueda, filtro, showToast])

  useEffect(() => { cargarStats() },       [cargarStats])
  useEffect(() => { cargarEstudiantes() }, [cargarEstudiantes])

  // Evento 1: clic en "Registrar"
  const handleRegistrar = useCallback(async (nombre, nota) => {
    try {
      const e = await api.registrarEstudiante(nombre, nota)
      showToast(`${e.nombre} registrado con nota ${e.nota.toFixed(1)}`)
      setEstudianteSeleccionado(null)
      await Promise.all([cargarEstudiantes(), cargarStats()])
    } catch (e) {
      showToast(e.message || 'No se pudo registrar', 'error')
      throw e
    }
  }, [cargarEstudiantes, cargarStats, showToast])

  // Evento 3: búsqueda — manejado via busqueda state + cargarEstudiantes

  // Evento 4: seleccionar estudiante en la tabla
  const handleSeleccionarEstudiante = useCallback((estudiante) => {
    setEstudianteSeleccionado(prev =>
      prev?.id === estudiante?.id ? null : estudiante
    )
  }, [])

  const handleFiltro = useCallback((f) => {
    setFiltro(f)
    setBusqueda('')
    setEstudianteSeleccionado(null)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <StatsPanel stats={stats} filtroActivo={filtro} onFiltro={handleFiltro} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <StudentForm onRegistrar={handleRegistrar} />
            <AnalisisPanel students={allStudents} />
          </div>

          <div className="lg:col-span-2">
            <StudentTable
              students={students}
              loading={loading}
              busqueda={busqueda}
              onBusqueda={setBusqueda}
              filtro={filtro}
              onFiltro={handleFiltro}
              onSeleccionarEstudiante={handleSeleccionarEstudiante}
              estudianteSeleccionado={estudianteSeleccionado}
            />
          </div>
        </div>
      </main>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  )
}
