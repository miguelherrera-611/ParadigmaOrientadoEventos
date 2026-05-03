# PATRÓN: Template Method (Comportamiento)
# Propósito: definir el esqueleto de una operación, dejando pasos a las subclases.
# Justificación: "validar entrada → procesar → mostrar resultado" es un flujo común
# en todos los handlers de eventos. El Template Method evita duplicar ese flujo.
# OCP: agregar nuevas operaciones hereda el flujo sin modificarlo.

from abc import ABC, abstractmethod
from typing import Any


class OperacionBase(ABC):
    """
    Clase abstracta con el Template Method.
    SRP: define solo el flujo genérico de operación.
    """

    def ejecutar(self) -> Any:
        """Template Method: flujo fijo que subclases no pueden sobreescribir."""
        try:
            datos = self._obtener_datos()
            self._validar(datos)
            resultado = self._procesar(datos)
            self._mostrar_resultado(resultado)
            return resultado
        except ValueError as e:
            self._manejar_error(str(e))
            return None

    @abstractmethod
    def _obtener_datos(self) -> Any:
        pass

    @abstractmethod
    def _validar(self, datos: Any) -> None:
        pass

    @abstractmethod
    def _procesar(self, datos: Any) -> Any:
        pass

    @abstractmethod
    def _mostrar_resultado(self, resultado: Any) -> None:
        pass

    def _manejar_error(self, mensaje: str) -> None:
        # Hook: las subclases pueden sobreescribir el manejo de error
        raise ValueError(mensaje)


class OperacionRegistro(OperacionBase):
    """
    Template Method concreto para registrar un estudiante.
    DIP: recibe dependencias por inyección.
    """

    def __init__(self, servicio, nombre: str, nota_str: str, on_success=None, on_error=None):
        self._servicio = servicio
        self._nombre = nombre
        self._nota_str = nota_str
        self._on_success = on_success or (lambda _: None)
        self._on_error = on_error or (lambda msg: None)

    def _obtener_datos(self):
        return {"nombre": self._nombre.strip(), "nota_str": self._nota_str.strip()}

    def _validar(self, datos):
        if not datos["nombre"]:
            raise ValueError("El nombre no puede estar vacío.")
        if not datos["nota_str"]:
            raise ValueError("La nota no puede estar vacía.")
        try:
            nota = float(datos["nota_str"])
        except ValueError:
            raise ValueError("La nota debe ser un número válido.")
        if not (0.0 <= nota <= 5.0):
            raise ValueError("La nota debe estar entre 0.0 y 5.0.")

    def _procesar(self, datos):
        nota = float(datos["nota_str"])
        return self._servicio.registrar_estudiante(datos["nombre"], nota)

    def _mostrar_resultado(self, resultado):
        self._on_success(resultado)

    def _manejar_error(self, mensaje: str):
        self._on_error(mensaje)
