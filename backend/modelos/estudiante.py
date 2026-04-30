# PRINCIPIO S (SRP): Este módulo solo define el modelo de datos Estudiante
# PRINCIPIO I (ISP): Interfaz IEstudiante pequeña y específica

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Optional
import uuid


class IEstudiante(ABC):
    """Interfaz base — ISP: contrato mínimo para cualquier tipo de estudiante."""

    @abstractmethod
    def esta_aprobado(self) -> bool:
        pass

    @abstractmethod
    def to_dict(self) -> dict:
        pass


@dataclass
class Estudiante(IEstudiante):
    """
    Modelo de datos principal.
    SRP: solo representa un estudiante, sin lógica de persistencia ni UI.
    """
    nombre: str
    nota: float
    id: str = field(default_factory=lambda: str(uuid.uuid4()))
    nota_minima_aprobacion: float = 3.0

    def esta_aprobado(self) -> bool:
        return self.nota >= self.nota_minima_aprobacion

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "nombre": self.nombre,
            "nota": self.nota,
            "estado": "Aprobado" if self.esta_aprobado() else "Reprobado",
        }

    def __str__(self) -> str:
        estado = "✓ Aprobado" if self.esta_aprobado() else "✗ Reprobado"
        return f"{self.nombre} — Nota: {self.nota:.1f} ({estado})"


@dataclass
class EstudianteDestacado(Estudiante):
    """
    PATRÓN: Factory Method / Liskov Substitution (LSP)
    Subclase que puede reemplazar a Estudiante sin romper el sistema.
    Extiende sin modificar la clase base (OCP).
    """
    mencion: str = "Destacado"

    def to_dict(self) -> dict:
        base = super().to_dict()
        base["mencion"] = self.mencion
        return base

    def __str__(self) -> str:
        return f"⭐ {super().__str__()} [{self.mencion}]"
