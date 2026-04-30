# Punto de entrada de la aplicación.
# SRP: solo inicializa las dependencias y lanza la UI.
# DIP: conecta las capas inyectando dependencias, sin lógica de negocio.

import sys
import os

# Asegura que el directorio raíz esté en el path (necesario en PyCharm)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from backend.repositorios.repositorio_estudiantes import RepositorioEstudiantes
from backend.servicios.servicio_notas import ServicioNotas
from frontend.app import VentanaPrincipal


def main():
    # Singleton: RepositorioEstudiantes siempre devuelve la misma instancia
    repositorio = RepositorioEstudiantes()

    # DIP: ServicioNotas recibe el repositorio por inyección de dependencia
    servicio = ServicioNotas(repositorio)

    # DIP: VentanaPrincipal recibe el servicio (IFacadeNotas) y el repositorio (IObservable)
    app = VentanaPrincipal(servicio=servicio, repositorio=repositorio)
    app.ejecutar()


if __name__ == "__main__":
    main()
