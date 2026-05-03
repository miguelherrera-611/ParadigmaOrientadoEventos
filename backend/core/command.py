# PATRÓN: Command (Comportamiento)
# Propósito: encapsular cada acción de botón como un objeto comando.
# Justificación: desacopla el emisor (botón) del receptor (servicio),
# permite un historial de acciones y facilita deshacer/rehacer.
# SRP: cada comando tiene una única responsabilidad.

from abc import ABC, abstractmethod
from typing import Any, Callable, Optional


class IComando(ABC):
    """ISP: interfaz mínima para cualquier comando."""

    @abstractmethod
    def ejecutar(self) -> Any:
        pass


class ComandoRegistrarEstudiante(IComando):
    """
    SRP: solo sabe cómo registrar un estudiante.
    DIP: recibe el servicio por inyección de dependencia.
    """

    def __init__(self, servicio, nombre: str, nota: float):
        self._servicio = servicio
        self._nombre = nombre
        self._nota = nota

    def ejecutar(self) -> Any:
        return self._servicio.registrar_estudiante(self._nombre, self._nota)


class ComandoCalcularPromedio(IComando):
    def __init__(self, servicio, callback: Callable[[float], None]):
        self._servicio = servicio
        self._callback = callback

    def ejecutar(self) -> Any:
        promedio = self._servicio.calcular_promedio()
        self._callback(promedio)
        return promedio


class ComandoBuscar(IComando):
    def __init__(self, servicio, criterio: str, callback: Callable[[list], None]):
        self._servicio = servicio
        self._criterio = criterio
        self._callback = callback

    def ejecutar(self) -> Any:
        resultados = self._servicio.buscar_por_nombre(self._criterio)
        self._callback(resultados)
        return resultados


class ComandoMostrarAprobados(IComando):
    def __init__(self, servicio, callback: Callable[[list], None]):
        self._servicio = servicio
        self._callback = callback

    def ejecutar(self) -> Any:
        aprobados = self._servicio.obtener_aprobados()
        self._callback(aprobados)
        return aprobados


class ComandoMostrarTodos(IComando):
    def __init__(self, servicio, callback: Callable[[list], None]):
        self._servicio = servicio
        self._callback = callback

    def ejecutar(self) -> Any:
        todos = self._servicio.obtener_todos()
        self._callback(todos)
        return todos


class ComandoMostrarMayorNota(IComando):
    def __init__(self, servicio, callback: Callable):
        self._servicio = servicio
        self._callback = callback

    def ejecutar(self) -> Any:
        estudiante = self._servicio.obtener_mayor_nota()
        self._callback(estudiante)
        return estudiante


class InvocadorComandos:
    """
    Invocador que ejecuta comandos y mantiene historial.
    OCP: no necesita conocer los comandos concretos.
    """

    def __init__(self):
        self._historial: list[IComando] = []

    def ejecutar(self, comando: IComando) -> Any:
        resultado = comando.ejecutar()
        self._historial.append(comando)
        return resultado

    def historial(self) -> list[IComando]:
        return list(self._historial)
