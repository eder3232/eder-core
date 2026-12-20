// Contrato de la familia «capas»: lo que se abre encima de la página (paneles, menús, confirmaciones).
// Cada arco decide el aspecto; aquí solo se fija qué existe y qué recibe.
import type { ComponentType, ReactNode } from "react"

export type LadoCapa = "top" | "right" | "bottom" | "left"
export type AlineacionCapa = "start" | "center" | "end"

/** Contenido que puede cerrar su capa: un nodo, o una función que recibe `cerrar` (para un botón «Guardar») */
export type ContenidoCerrable = ReactNode | ((cerrar: () => void) => ReactNode)

/* ── Menús: los mismos items para el desplegable, el contextual y la barra ── */

export interface MenuItemAccion {
  type?: "item" | undefined
  label: ReactNode
  /** Un ícono (por ejemplo de Phosphor) */
  icon?: ReactNode | undefined
  /** Atajo de teclado que se muestra a la derecha (solo texto: no lo registra) */
  shortcut?: string | undefined
  onSelect?: (() => void) | undefined
  /** Acción peligrosa (borrar, salir): va en el color de señal */
  destructive?: boolean | undefined
  disabled?: boolean | undefined
}

export interface MenuItemCasilla {
  type: "checkbox"
  label: ReactNode
  icon?: ReactNode | undefined
  checked?: boolean | undefined
  defaultChecked?: boolean | undefined
  onCheckedChange?: ((checked: boolean) => void) | undefined
  disabled?: boolean | undefined
}

export interface MenuItemRadio {
  type: "radio"
  options: { value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean }[]
  value?: string | undefined
  defaultValue?: string | undefined
  onValueChange?: ((value: string) => void) | undefined
}

export interface MenuItemSubmenu {
  type: "sub"
  label: ReactNode
  icon?: ReactNode | undefined
  items: MenuItem[]
  disabled?: boolean | undefined
}

export type MenuItem =
  | MenuItemAccion
  | MenuItemCasilla
  | MenuItemRadio
  | MenuItemSubmenu
  /** Rótulo de un grupo */
  | { type: "label"; label: ReactNode }
  | { type: "separator" }

export interface DropdownMenuProps {
  /** El elemento que abre el menú (normalmente un Button) */
  trigger: ReactNode
  items: MenuItem[]
  side?: LadoCapa | undefined
  align?: AlineacionCapa | undefined
  open?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
  className?: string | undefined
}

export interface ContextMenuProps {
  /** El área donde el clic derecho (o mantener apretado en el celular) abre el menú */
  children: ReactNode
  items: MenuItem[]
  disabled?: boolean | undefined
  /** Clase del área */
  className?: string | undefined
}

export interface MenubarMenu {
  value?: string | undefined
  label: ReactNode
  items: MenuItem[]
}

export interface MenubarProps {
  menus: MenubarMenu[]
  className?: string | undefined
}

/* ── Paneles ── */

export interface TooltipProps {
  /** El disparador: se usa con asChild, así que debe reenviar props y ref (un Button, un <a>…) */
  children: ReactNode
  /** El texto corto de la ayuda */
  content: ReactNode
  /** Por defecto arriba */
  side?: LadoCapa | undefined
  /** Milisegundos antes de aparecer; por defecto 150 */
  delayDuration?: number | undefined
  className?: string | undefined
}

export interface HoverCardProps {
  /** El disparador (normalmente un link): se usa con asChild, así que debe reenviar props y ref */
  children: ReactNode
  /** Ficha estructurada: imagen o avatar, título, descripción y un pie (cifras, links) */
  media?: ReactNode | undefined
  title?: ReactNode | undefined
  description?: ReactNode | undefined
  footer?: ReactNode | undefined
  /** Contenido libre, debajo de lo estructurado */
  content?: ReactNode | undefined
  side?: LadoCapa | undefined
  /** Milisegundos antes de abrirse; por defecto 150 */
  openDelay?: number | undefined
  className?: string | undefined
}

export interface PopoverProps {
  /** El elemento que abre el panel (normalmente un Button) */
  trigger: ReactNode
  title?: ReactNode | undefined
  children: ContenidoCerrable
  side?: LadoCapa | undefined
  align?: AlineacionCapa | undefined
  open?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
  className?: string | undefined
}

export interface AlertDialogProps {
  trigger: ReactNode
  title: ReactNode
  description?: ReactNode | undefined
  children?: ReactNode | undefined
  /** Texto del botón que confirma */
  actionLabel: ReactNode
  onAction?: (() => void) | undefined
  /** Por defecto «Cancelar» */
  cancelLabel?: ReactNode | undefined
  /** Acción que no se puede deshacer: la confirmación va en el color de señal */
  destructive?: boolean | undefined
  /** Ícono junto al título (en Karen, el aviso de error si es destructiva) */
  icon?: ReactNode | undefined
  open?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
}

export interface SheetProps {
  trigger: ReactNode
  title: ReactNode
  description?: ReactNode | undefined
  children?: ContenidoCerrable | undefined
  /** Abajo del contenido (los botones) */
  footer?: ContenidoCerrable | undefined
  /** Por defecto a la derecha */
  side?: LadoCapa | undefined
  /** Texto para lectores de pantalla del botón de cerrar; por defecto «Cerrar» */
  closeLabel?: string | undefined
  open?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
}

export interface DrawerProps {
  trigger: ReactNode
  title: ReactNode
  description?: ReactNode | undefined
  children?: ContenidoCerrable | undefined
  footer?: ContenidoCerrable | undefined
  open?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
}

export interface ArcUICapas {
  /** Ayuda corta al pasar el mouse o enfocar */
  Tooltip: ComponentType<TooltipProps>
  /** Ficha que aparece al pasar el mouse por un link */
  HoverCard: ComponentType<HoverCardProps>
  Popover: ComponentType<PopoverProps>
  DropdownMenu: ComponentType<DropdownMenuProps>
  ContextMenu: ComponentType<ContextMenuProps>
  Menubar: ComponentType<MenubarProps>
  AlertDialog: ComponentType<AlertDialogProps>
  /** Panel lateral */
  Sheet: ComponentType<SheetProps>
  /** Cajón que sube desde abajo (y se cierra arrastrándolo) */
  Drawer: ComponentType<DrawerProps>
}
