"""
Capa API REST — puente entre el backend Python y el frontend React.
No modifica ningún archivo existente del backend.
Ejecutar con: uvicorn api:app --reload
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List

from backend.repositorios.repositorio_estudiantes import RepositorioEstudiantes
from backend.servicios.servicio_notas import ServicioNotas

app = FastAPI(title="Sistema de Notas API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

repositorio = RepositorioEstudiantes()
servicio    = ServicioNotas(repositorio)

# Diccionario en memoria: student_id -> lista de notas individuales
# Al registrar, se inicializa con la nota inicial del estudiante
notas_por_estudiante: dict[str, list[float]] = {}


class EstudianteIn(BaseModel):
    nombre: str
    nota: float = Field(ge=0.0, le=5.0)


class NotaIn(BaseModel):
    nota: float = Field(ge=0.0, le=5.0, description="Nota entre 0.0 y 5.0")


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _todos_dict() -> dict:
    return {e.to_dict()["id"]: e for e in servicio.obtener_todos()}


def _get_notas(student_id: str, todos: dict) -> list[float]:
    """Devuelve las notas del estudiante, inicializando si es necesario."""
    if student_id not in notas_por_estudiante:
        notas_por_estudiante[student_id] = [todos[student_id].nota]
    return notas_por_estudiante[student_id]


# ---------------------------------------------------------------------------
# Endpoints existentes
# ---------------------------------------------------------------------------

@app.post("/estudiantes", status_code=201)
def registrar(data: EstudianteIn):
    try:
        e = servicio.registrar_estudiante(data.nombre, data.nota)
        d = e.to_dict()
        notas_por_estudiante[d["id"]] = [data.nota]
        return d
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/estudiantes")
def obtener_todos():
    return [e.to_dict() for e in servicio.obtener_todos()]


@app.get("/estudiantes/aprobados")
def aprobados():
    return [e.to_dict() for e in servicio.obtener_aprobados()]


@app.get("/estudiantes/reprobados")
def reprobados():
    return [e.to_dict() for e in servicio.obtener_todos() if not e.esta_aprobado()]


@app.get("/estudiantes/destacados")
def destacados():
    return [e.to_dict() for e in servicio.obtener_todos() if e.to_dict().get("mencion")]


@app.get("/estudiantes/stats")
def stats():
    todos = servicio.obtener_todos()
    aprobados_list = servicio.obtener_aprobados()
    if not todos:
        return {"total": 0, "promedio": None, "mayor_nota": None, "aprobados": 0}
    return {
        "total": len(todos),
        "promedio": round(servicio.calcular_promedio(), 2),
        "mayor_nota": servicio.obtener_mayor_nota().to_dict(),
        "aprobados": len(aprobados_list),
    }


@app.get("/estudiantes/buscar")
def buscar(nombre: str = ""):
    return [e.to_dict() for e in servicio.buscar_por_nombre(nombre)]


# ---------------------------------------------------------------------------
# Endpoints de notas por estudiante (múltiples notas)
# ---------------------------------------------------------------------------

@app.get("/estudiantes/{student_id}/notas")
def obtener_notas_estudiante(student_id: str):
    todos = _todos_dict()
    if student_id not in todos:
        raise HTTPException(status_code=404, detail="Estudiante no encontrado")
    notas = _get_notas(student_id, todos)
    return {"notas": notas, "total": len(notas)}


@app.post("/estudiantes/{student_id}/notas")
def agregar_nota_estudiante(student_id: str, data: NotaIn):
    todos = _todos_dict()
    if student_id not in todos:
        raise HTTPException(status_code=404, detail="Estudiante no encontrado")
    notas = _get_notas(student_id, todos)
    notas.append(data.nota)
    return {"notas": notas, "total": len(notas)}


@app.get("/estudiantes/{student_id}/promedio")
def promedio_estudiante(student_id: str):
    todos = _todos_dict()
    if student_id not in todos:
        raise HTTPException(status_code=404, detail="Estudiante no encontrado")
    notas = _get_notas(student_id, todos)
    promedio = sum(notas) / len(notas)
    return {
        "promedio": round(promedio, 2),
        "notas": notas,
        "total": len(notas),
        "aprobado": promedio >= 3.0,
    }
