from .facade import IFacadeNotas
from .adapter import AdaptadorEstudianteVista
from .decorator import TooltipDecorator, ValidacionVisualDecorator
from .bridge import IImplementadorTabla, AbstractTabla

__all__ = [
    "IFacadeNotas",
    "AdaptadorEstudianteVista",
    "TooltipDecorator",
    "ValidacionVisualDecorator",
    "IImplementadorTabla",
    "AbstractTabla",
]
