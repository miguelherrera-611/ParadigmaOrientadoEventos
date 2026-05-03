from abc import ABC, abstractmethod
from typing import List
from backend.modelos.estudiante import IEstudiante
from backend.core.singleton import SingletonMeta
from backend.core.observer import Observable, EVENTO_ESTUDIANTE_AGREGADO, EVENTO_DATOS_CAMBIADOS


class IRepositorioEstudiantes(ABC):
    @abstractmethod
    def agregar(self, estudiante: IEstudiante) -> None:
        pass

    @abstractmethod
    def obtener_todos(self) -> List[IEstudiante]:
        pass

    @abstractmethod
    def buscar_por_nombre(self, nombre: str) -> List[IEstudiante]:
        pass

    @abstractmethod
    def limpiar(self) -> None:
        pass


class RepositorioEstudiantes(IRepositorioEstudiantes, Observable, metaclass=SingletonMeta):

    def __init__(self):
        Observable.__init__(self)
        self._estudiantes: List[IEstudiante] = []

    def agregar(self, estudiante: IEstudiante) -> None:
        self._estudiantes.append(estudiante)
        self.notificar(EVENTO_ESTUDIANTE_AGREGADO, estudiante)
        self.notificar(EVENTO_DATOS_CAMBIADOS, list(self._estudiantes))

    def obtener_todos(self) -> List[IEstudiante]:
        return list(self._estudiantes)

    def buscar_por_nombre(self, nombre: str) -> List[IEstudiante]:
        lower = nombre.strip().lower()
        return [e for e in self._estudiantes if lower in e.nombre.lower()]

    def limpiar(self) -> None:
        self._estudiantes.clear()
        self.notificar(EVENTO_DATOS_CAMBIADOS, list(self._estudiantes))

    def __len__(self) -> int:
        return len(self._estudiantes)
