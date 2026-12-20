// Contrato de la familia «navegación»: lo que abre, pliega y lleva de un lado a otro.
// Cada arco decide el aspecto; aquí solo se fija qué existe y qué recibe.
import type { ComponentType, ReactNode } from "react"
import type { NavLinkComponent } from "../index"

export interface AccordionItem {
  value: string
  title: ReactNode
  content: ReactNode
  disabled?: boolean | undefined
}

interface AccordionBase {
  items: AccordionItem[]
  className?: string | undefined
}

/** Una sección abierta a la vez (por defecto) */
export interface AccordionSingleProps extends AccordionBase {
  type?: "single" | undefined
  /** Se puede cerrar la que está abierta (por defecto sí) */
  collapsible?: boolean | undefined
  value?: string | undefined
  defaultValue?: string | undefined
  onValueChange?: ((value: string) => void) | undefined
}

/** Varias secciones abiertas a la vez */
export interface AccordionMultipleProps extends AccordionBase {
  type: "multiple"
  value?: string[] | undefined
  defaultValue?: string[] | undefined
  onValueChange?: ((value: string[]) => void) | undefined
}

export type AccordionProps = AccordionSingleProps | AccordionMultipleProps

export interface CollapsibleProps {
  /** Lo que se lee siempre, al lado del botón */
  title: ReactNode
  /** Lo que se abre */
  children: ReactNode
  open?: boolean | undefined
  defaultOpen?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
  /** Texto del botón cerrado y abierto */
  showLabel?: ReactNode | undefined
  hideLabel?: ReactNode | undefined
  className?: string | undefined
}

export interface BreadcrumbItem {
  label: ReactNode
  /** Sin href, la miga es texto. La última es siempre la página actual. */
  href?: string | undefined
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  LinkComponent?: NavLinkComponent | undefined
  /** Nombre de la navegación para lectores de pantalla */
  label?: string | undefined
  className?: string | undefined
}

export interface PaginationProps {
  /** Total de páginas */
  total: number
  /** Página actual, desde 1 */
  page?: number | undefined
  defaultPage?: number | undefined
  onPageChange?: ((page: number) => void) | undefined
  /** Páginas vecinas a cada lado de la actual antes de los puntos suspensivos (por defecto 1) */
  siblings?: number | undefined
  label?: string | undefined
  previousLabel?: string | undefined
  nextLabel?: string | undefined
  className?: string | undefined
}

export interface NavigationMenuLink {
  href: string
  label: ReactNode
  description?: ReactNode | undefined
  icon?: ReactNode | undefined
}

export interface NavigationMenuItem {
  label: ReactNode
  /** Marca el item como la sección actual (la barra inclinada queda puesta) */
  active?: boolean | undefined
  /** Link directo: sin panel */
  href?: string | undefined
  /** Panel desplegable con links */
  links?: NavigationMenuLink[] | undefined
}

export interface NavigationMenuProps {
  items: NavigationMenuItem[]
  /** Debe pasar sus props al <a> (Radix maneja el foco por asChild) */
  LinkComponent?: NavLinkComponent | undefined
  className?: string | undefined
}

export interface SidebarItem {
  /** Identifica el ítem activo */
  id: string
  label: string
  icon: ReactNode
  /** Con href es un link; sin href, un botón que llama a onSelect */
  href?: string | undefined
}

export interface SidebarSection {
  title?: ReactNode | undefined
  items: SidebarItem[]
}

export interface SidebarProps {
  sections: SidebarSection[]
  /** Arriba: el logo o el nombre de la app (se oculta al plegar) */
  header?: ReactNode | undefined
  activeId?: string | undefined
  onSelect?: ((id: string) => void) | undefined
  LinkComponent?: NavLinkComponent | undefined
  /** Plegada quedan solo los íconos */
  collapsed?: boolean | undefined
  defaultCollapsed?: boolean | undefined
  onCollapsedChange?: ((collapsed: boolean) => void) | undefined
  collapseLabel?: string | undefined
  expandLabel?: string | undefined
  label?: string | undefined
  className?: string | undefined
}

export interface ScrollAreaProps {
  children: ReactNode
  orientation?: "vertical" | "horizontal" | "both" | undefined
  /** Dibuja el marco del arco alrededor (por defecto sí) */
  framed?: boolean | undefined
  /** El alto (o ancho) va aquí: h-52, max-h-96… */
  className?: string | undefined
  viewportClassName?: string | undefined
}

export interface ArcUINavegacion {
  Accordion: ComponentType<AccordionProps>
  Collapsible: ComponentType<CollapsibleProps>
  Breadcrumb: ComponentType<BreadcrumbProps>
  Pagination: ComponentType<PaginationProps>
  NavigationMenu: ComponentType<NavigationMenuProps>
  Sidebar: ComponentType<SidebarProps>
  ScrollArea: ComponentType<ScrollAreaProps>
}
