# PATRÓN: Singleton (Creacional)
# Propósito: garantizar una única instancia del repositorio en toda la app.
# Justificación: el repositorio es la "fuente de verdad" de los datos en memoria;
# tener múltiples instancias generaría estados inconsistentes.

import threading
from abc import ABCMeta


class SingletonMeta(ABCMeta):
    """
    Metaclase thread-safe para Singleton.
    Hereda de ABCMeta para ser compatible con clases que usan ABC/abstractmethod.
    OCP: las clases que usen esta metaclase no necesitan modificarse para ser Singleton.
    """
    _instances: dict = {}
    _lock: threading.Lock = threading.Lock()

    def __call__(cls, *args, **kwargs):
        with cls._lock:
            if cls not in cls._instances:
                instance = super().__call__(*args, **kwargs)
                cls._instances[cls] = instance
        return cls._instances[cls]

    @classmethod
    def reset(mcs, cls):
        """Utilidad para tests: elimina la instancia registrada."""
        mcs._instances.pop(cls, None)
