# PATRÓN: Observer (Comportamiento)
# Propósito: notificar automáticamente a la vista cuando cambian los datos.
# Justificación: desacopla el repositorio (sujeto) de los componentes UI (observadores).
# DIP: el repositorio depende de la abstracción IObservador, no de clases concretas de Tkinter.
# OCP: agregar nuevos observadores no modifica el repositorio.

from abc import ABC, abstractmethod
from typing import Any


class IObservador(ABC):
    """Interfaz mínima — ISP: solo el método que el observador debe implementar."""

    @abstractmethod
    def actualizar(self, evento: str, datos: Any = None) -> None:
        pass


class IObservable(ABC):
    """Interfaz del sujeto observable."""

    @abstractmethod
    def suscribir(self, observador: IObservador) -> None:
        pass

    @abstractmethod
    def desuscribir(self, observador: IObservador) -> None:
        pass

    @abstractmethod
    def notificar(self, evento: str, datos: Any = None) -> None:
        pass


class Observable(IObservable):
    """
    Implementación base reutilizable del sujeto.
    OCP: las subclases heredan la gestión de observadores sin modificarla.
    """

    def __init__(self):
        self._observadores: list[IObservador] = []

    def suscribir(self, observador: IObservador) -> None:
        if observador not in self._observadores:
            self._observadores.append(observador)

    def desuscribir(self, observador: IObservador) -> None:
        self._observadores = [o for o in self._observadores if o is not observador]

    def notificar(self, evento: str, datos: Any = None) -> None:
        for obs in list(self._observadores):
            obs.actualizar(evento, datos)


# Constantes de eventos para evitar strings mágicos
EVENTO_ESTUDIANTE_AGREGADO = "estudiante_agregado"
EVENTO_DATOS_CAMBIADOS = "datos_cambiados"
