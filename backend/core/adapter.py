# PATRÓN: Adapter (Estructural)
# Propósito: adaptar los objetos Estudiante (modelo de dominio) al formato
# que requiere ttk.Treeview (tuplas de strings).
# Justificación: la vista no debe conocer la estructura interna del modelo,
# ni el modelo debe acoplarse al framework visual.
# SRP: el adaptador tiene una sola responsabilidad: transformar la interfaz.

from typing import List, Tuple
from backend.modelos.estudiante import IEstudiante


class AdaptadorEstudianteVista:
    """
    Adapter: convierte IEstudiante → tupla compatible con ttk.Treeview.
    OCP: si el modelo cambia, solo se modifica este adaptador.
    """

    COLUMNAS = ("Nombre", "Nota", "Estado")

    @staticmethod
    def a_fila(estudiante: IEstudiante) -> Tuple[str, str, str]:
        d = estudiante.to_dict()
        nota_fmt = f"{d['nota']:.1f}"
        estado = d.get("estado", "")
        mencion = d.get("mencion", "")
        estado_completo = f"{estado} ⭐" if mencion else estado
        return (d["nombre"], nota_fmt, estado_completo)

    @staticmethod
    def a_filas(estudiantes: List[IEstudiante]) -> List[Tuple[str, str, str]]:
        return [AdaptadorEstudianteVista.a_fila(e) for e in estudiantes]

    @staticmethod
    def a_detalle(estudiante: IEstudiante) -> str:
        d = estudiante.to_dict()
        lineas = [
            f"Nombre : {d['nombre']}",
            f"Nota   : {d['nota']:.1f} / 5.0",
            f"Estado : {d['estado']}",
        ]
        if "mencion" in d:
            lineas.append(f"Mención: {d['mencion']}")
        return "\n".join(lineas)
