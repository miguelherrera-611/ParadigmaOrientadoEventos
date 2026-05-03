# PATRÓN: Decorator (Estructural)
# Propósito: agregar funcionalidades a componentes visuales Tkinter dinámicamente.
# Justificación: añadir tooltips, validación visual o estilos sin modificar
# los widgets ni crear subclases (OCP).
# SRP: cada decorador agrega una sola responsabilidad adicional.

import tkinter as tk
from tkinter import ttk
from typing import Callable, Optional


class TooltipDecorator:
    """
    Decorator para agregar tooltips a cualquier widget Tkinter.
    OCP: el widget original no se modifica; se le "envuelve".
    """

    def __init__(self, widget: tk.Widget, texto: str):
        self._widget = widget
        self._texto = texto
        self._ventana_tooltip: Optional[tk.Toplevel] = None
        widget.bind("<Enter>", self._mostrar)
        widget.bind("<Leave>", self._ocultar)

    def _mostrar(self, event=None):
        x = self._widget.winfo_rootx() + 20
        y = self._widget.winfo_rooty() + self._widget.winfo_height() + 5
        self._ventana_tooltip = tk.Toplevel(self._widget)
        self._ventana_tooltip.wm_overrideredirect(True)
        self._ventana_tooltip.wm_geometry(f"+{x}+{y}")
        label = tk.Label(
            self._ventana_tooltip,
            text=self._texto,
            background="#ffffe0",
            relief="solid",
            borderwidth=1,
            font=("Segoe UI", 9),
            padx=4,
            pady=2,
        )
        label.pack()

    def _ocultar(self, event=None):
        if self._ventana_tooltip:
            self._ventana_tooltip.destroy()
            self._ventana_tooltip = None


class ValidacionVisualDecorator:
    """
    Decorator que colorea un Entry en rojo cuando su contenido es inválido.
    OCP: no modifica la clase Entry; agrega comportamiento externamente.
    """

    COLOR_VALIDO = "white"
    COLOR_INVALIDO = "#ffe0e0"

    def __init__(self, entry: ttk.Entry, validador: Callable[[str], bool]):
        self._entry = entry
        self._validador = validador
        entry.bind("<FocusOut>", self._validar)
        entry.bind("<KeyRelease>", self._validar)

    def _validar(self, event=None):
        valor = self._entry.get()
        es_valido = self._validador(valor)
        try:
            self._entry.configure(background=self.COLOR_VALIDO if es_valido else self.COLOR_INVALIDO)
        except tk.TclError:
            pass
