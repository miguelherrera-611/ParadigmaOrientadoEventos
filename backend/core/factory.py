# PATRÓN: Factory Method (Creacional)
# Propósito: delegar la creación de objetos Estudiante a subclases/métodos especializados.
# Justificación: permite crear EstudianteNormal o EstudianteDestacado sin que el
# cliente conozca las clases concretas, cumpliendo DIP.

from abc import ABC, abstractmethod
from backend.modelos.estudiante import IEstudiante, Estudiante, EstudianteDestacado

UMBRAL_DESTACADO = 4.5


class EstudianteCreator(ABC):
    """Clase base con el Factory Method."""

    @abstractmethod
    def crear_estudiante(self, nombre: str, nota: float) -> IEstudiante:
        pass

    def registrar(self, nombre: str, nota: float) -> IEstudiante:
        # Template Method embebido: validar → crear → devolver
        estudiante = self.crear_estudiante(nombre, nota)
        return estudiante


class EstudianteNormalCreator(EstudianteCreator):
    def crear_estudiante(self, nombre: str, nota: float) -> IEstudiante:
        return Estudiante(nombre=nombre, nota=nota)


class EstudianteDestacadoCreator(EstudianteCreator):
    def crear_estudiante(self, nombre: str, nota: float) -> IEstudiante:
        return EstudianteDestacado(nombre=nombre, nota=nota, mencion="Excelencia")


def get_creator(nota: float) -> EstudianteCreator:
    """
    Función de selección de factory.
    OCP: agregar nuevos tipos de estudiante no modifica esta función,
    solo se añade una nueva rama o subclase.
    """
    if nota >= UMBRAL_DESTACADO:
        return EstudianteDestacadoCreator()
    return EstudianteNormalCreator()
