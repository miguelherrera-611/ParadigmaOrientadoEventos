# PATRÓN: Strategy (Comportamiento)
# Propósito: intercambiar algoritmos de búsqueda/filtrado en tiempo de ejecución.
# Justificación: "buscar por nombre", "mostrar solo aprobados" y "mostrar todos"
# son estrategias distintas que comparten la misma interfaz.
# OCP: agregar una nueva estrategia no modifica el código existente.

from abc import ABC, abstractmethod
from typing import List
from backend.modelos.estudiante import IEstudiante


class IEstrategiaBusqueda(ABC):
    """ISP: interfaz específica para estrategias de filtrado."""

    @abstractmethod
    def filtrar(self, estudiantes: List[IEstudiante], criterio: str = "") -> List[IEstudiante]:
        pass


class EstrategiaTodasLasNotas(IEstrategiaBusqueda):
    def filtrar(self, estudiantes: List[IEstudiante], criterio: str = "") -> List[IEstudiante]:
        return list(estudiantes)


class EstrategiaBusquedaPorNombre(IEstrategiaBusqueda):
    def filtrar(self, estudiantes: List[IEstudiante], criterio: str = "") -> List[IEstudiante]:
        criterio_lower = criterio.strip().lower()
        if not criterio_lower:
            return list(estudiantes)
        return [e for e in estudiantes if criterio_lower in e.nombre.lower()]


class EstrategiaAprobados(IEstrategiaBusqueda):
    def filtrar(self, estudiantes: List[IEstudiante], criterio: str = "") -> List[IEstudiante]:
        return [e for e in estudiantes if e.esta_aprobado()]


class EstrategiaReprobados(IEstrategiaBusqueda):
    def filtrar(self, estudiantes: List[IEstudiante], criterio: str = "") -> List[IEstudiante]:
        return [e for e in estudiantes if not e.esta_aprobado()]


class ContextoBusqueda:
    """
    Contexto que usa una estrategia de búsqueda.
    DIP: depende de la abstracción IEstrategiaBusqueda.
    """

    def __init__(self, estrategia: IEstrategiaBusqueda = None):
        self._estrategia = estrategia or EstrategiaTodasLasNotas()

    def set_estrategia(self, estrategia: IEstrategiaBusqueda) -> None:
        self._estrategia = estrategia

    def ejecutar(self, estudiantes: List[IEstudiante], criterio: str = "") -> List[IEstudiante]:
        return self._estrategia.filtrar(estudiantes, criterio)
