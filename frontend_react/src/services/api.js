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

export const obtenerTodos = () => request('/estudiantes')

export const obtenerAprobados = () => request('/estudiantes/aprobados')

export const obtenerStats = () => request('/estudiantes/stats')

export const buscarEstudiante = (nombre) =>
  request(`/estudiantes/buscar?nombre=${encodeURIComponent(nombre)}`)
