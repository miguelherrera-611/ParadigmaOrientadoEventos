# PATRÓN: Bridge (Estructural)
# Propósito: separar la abstracción del componente de tabla de su implementación
# visual concreta (Treeview u otro widget).
# Justificación: si se quisiera cambiar Treeview por una tabla personalizada,
# solo se reemplaza la implementación sin tocar la abstracción.
# DIP: la abstracción depende de IImplementadorTabla, no de Treeview directamente.

from abc import ABC, abstractmethod
from typing import List, Tuple


class IImplementadorTabla(ABC):
    """ISP: interfaz específica para la implementación de tabla."""

    @abstractmethod
    def limpiar(self) -> None:
        pass

    @abstractmethod
    def insertar_fila(self, valores: Tuple) -> None:
        pass

    @abstractmethod
    def get_seleccion(self) -> Tuple | None:
        pass


class AbstractTabla(ABC):
    """
    Abstracción del componente tabla.
    Bridge: mantiene referencia a la implementación, no hereda de ella.
    """

    def __init__(self, implementador: IImplementadorTabla):
        self._impl = implementador

    def refrescar(self, filas: List[Tuple]) -> None:
        self._impl.limpiar()
        for fila in filas:
            self._impl.insertar_fila(fila)

    def obtener_seleccion(self) -> Tuple | None:
        return self._impl.get_seleccion()
