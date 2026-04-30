# PRINCIPIO S (SRP): Solo contiene reglas de negocio sobre notas.
# PRINCIPIO D (DIP): Depende de abstracciones (interfaces), no de clases concretas.
# PATRÓN Facade: implementa IFacadeNotas para que el frontend tenga un único punto de acceso.
# PATRÓN Strategy: delega el filtrado a ContextoBusqueda.
# PATRÓN Factory Method: usa get_creator para instanciar el tipo correcto de estudiante.

from typing import List, Optional
from backend.modelos.estudiante import IEstudiante
from backend.repositorios.repositorio_estudiantes import IRepositorioEstudiantes
from patrones.estructurales.facade import IFacadeNotas
from patrones.creacionales.factory import get_creator
from patrones.comportamiento.strategy import (
    ContextoBusqueda,
    EstrategiaBusquedaPorNombre,
    EstrategiaAprobados,
    EstrategiaTodasLasNotas,
)


class ServicioNotas(IFacadeNotas):
    """
    Servicio de negocio que implementa la fachada del sistema.
    DIP: recibe el repositorio por inyección, nunca lo instancia directamente.
    """

    def __init__(self, repositorio: IRepositorioEstudiantes):
        self._repo = repositorio
        self._contexto = ContextoBusqueda()

    # --- Facade ---------------------------------------------------------------

    def registrar_estudiante(self, nombre: str, nota: float) -> IEstudiante:
        """Factory Method: elige el creator según la nota y delega la creación."""
        if not nombre.strip():
            raise ValueError("El nombre no puede estar vacío.")
        if not (0.0 <= nota <= 5.0):
            raise ValueError("La nota debe estar entre 0.0 y 5.0.")
        creator = get_creator(nota)
        estudiante = creator.registrar(nombre.strip(), nota)
        self._repo.agregar(estudiante)
        return estudiante

    def obtener_todos(self) -> List[IEstudiante]:
        """Strategy: usa EstrategiaTodasLasNotas."""
        self._contexto.set_estrategia(EstrategiaTodasLasNotas())
        return self._contexto.ejecutar(self._repo.obtener_todos())

    def calcular_promedio(self) -> float:
        todos = self._repo.obtener_todos()
        if not todos:
            raise ValueError("No hay estudiantes registrados.")
        return sum(e.nota for e in todos) / len(todos)

    def obtener_mayor_nota(self) -> Optional[IEstudiante]:
        todos = self._repo.obtener_todos()
        if not todos:
            raise ValueError("No hay estudiantes registrados.")
        return max(todos, key=lambda e: e.nota)

    def obtener_aprobados(self) -> List[IEstudiante]:
        """Strategy: usa EstrategiaAprobados."""
        self._contexto.set_estrategia(EstrategiaAprobados())
        return self._contexto.ejecutar(self._repo.obtener_todos())

    def buscar_por_nombre(self, nombre: str) -> List[IEstudiante]:
        """Strategy: usa EstrategiaBusquedaPorNombre."""
        self._contexto.set_estrategia(EstrategiaBusquedaPorNombre())
        return self._contexto.ejecutar(self._repo.obtener_todos(), nombre)

    def total_estudiantes(self) -> int:
        return len(self._repo.obtener_todos())
