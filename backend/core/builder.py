# PATRÓN: Builder (Creacional)
# Propósito: construir objetos Estudiante complejos paso a paso.
# Justificación: si el modelo crece (foto, materias, historial), el Builder
# aísla la construcción del objeto de su representación final.
# SRP: la responsabilidad de "cómo construir" queda en el Builder, no en el modelo.

from backend.modelos.estudiante import Estudiante, EstudianteDestacado, IEstudiante


class EstudianteBuilder:
    """
    Builder concreto.
    DIP: el cliente usa IEstudianteBuilder (abstracción), no la clase concreta.
    """

    def __init__(self):
        self._nombre: str = ""
        self._nota: float = 0.0
        self._mencion: str | None = None

    def con_nombre(self, nombre: str) -> "EstudianteBuilder":
        self._nombre = nombre.strip()
        return self

    def con_nota(self, nota: float) -> "EstudianteBuilder":
        self._nota = nota
        return self

    def con_mencion(self, mencion: str) -> "EstudianteBuilder":
        self._mencion = mencion
        return self

    def build(self) -> IEstudiante:
        if not self._nombre:
            raise ValueError("El nombre del estudiante no puede estar vacío.")
        if not (0.0 <= self._nota <= 5.0):
            raise ValueError("La nota debe estar entre 0.0 y 5.0.")

        if self._mencion:
            return EstudianteDestacado(
                nombre=self._nombre,
                nota=self._nota,
                mencion=self._mencion,
            )
        return Estudiante(nombre=self._nombre, nota=self._nota)

    def reset(self) -> "EstudianteBuilder":
        self._nombre = ""
        self._nota = 0.0
        self._mencion = None
        return self
