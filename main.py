import sys
import os

# Necesario para que PyCharm resuelva los módulos desde la  raíz
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from backend.repositorios.repositorio_estudiantes import RepositorioEstudiantes
from backend.servicios.servicio_notas import ServicioNotas
from frontend.app import VentanaPrincipal


def main():
    repositorio = RepositorioEstudiantes()
    servicio = ServicioNotas(repositorio)
    app = VentanaPrincipal(servicio=servicio, repositorio=repositorio)
    app.ejecutar()


if __name__ == "__main__":
    main()
