# PATRÓN: Facade (Estructural)
# Propósito: proveer una interfaz simplificada al subsistema backend.
# Justificación: el frontend no necesita conocer servicios, repositorios ni builders.
# Un único punto de entrada reduce el acoplamiento.
# SRP: la fachada solo delega; no contiene lógica de negocio.
# DIP: el frontend depende de esta fachada (abstracción), no del backend directamente.

from abc import ABC, abstractmethod
from typing import List, Optional, Any


class IFacadeNotas(ABC):
    """ISP: interfaz específica para las operaciones que el frontend necesita."""

    @abstractmethod
    def registrar_estudiante(self, nombre: str, nota: float) -> Any:
        pass

    @abstractmethod
    def obtener_todos(self) -> List[Any]:
        pass

    @abstractmethod
    def calcular_promedio(self) -> float:
        pass

    @abstractmethod
    def obtener_mayor_nota(self) -> Optional[Any]:
        pass

    @abstractmethod
    def obtener_aprobados(self) -> List[Any]:
        pass

    @abstractmethod
    def buscar_por_nombre(self, nombre: str) -> List[Any]:
        pass
