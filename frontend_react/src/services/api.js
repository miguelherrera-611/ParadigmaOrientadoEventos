const BASE = 'http://localhost:8000'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || 'Error en el servidor')
  return data
}

export const registrarEstudiante = (nombre, nota) =>
  request('/estudiantes', {
    method: 'POST',
    body: JSON.stringify({ nombre, nota: parseFloat(nota) }),
  })

export const obtenerTodos      = () => request('/estudiantes')
export const obtenerAprobados  = () => request('/estudiantes/aprobados')
export const obtenerReprobados = () => request('/estudiantes/reprobados')
export const obtenerDestacados = () => request('/estudiantes/destacados')
export const obtenerStats      = () => request('/estudiantes/stats')
export const buscarEstudiante  = (nombre) =>
  request(`/estudiantes/buscar?nombre=${encodeURIComponent(nombre)}`)

// --- Notas por estudiante ---
export const obtenerNotasEstudiante  = (id) => request(`/estudiantes/${id}/notas`)
export const agregarNotaEstudiante   = (id, nota) =>
  request(`/estudiantes/${id}/notas`, {
    method: 'POST',
    body: JSON.stringify({ nota: parseFloat(nota) }),
  })
export const calcularPromedioEstudiante = (id) => request(`/estudiantes/${id}/promedio`)
