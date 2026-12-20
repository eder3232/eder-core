// Contrato de componentes: TODA serie de arco (src/arcs/<id>/ui) debe exportar estos componentes
// con estas props. Así, cambiar de arco en src/ui/index.ts nunca rompe el sitio.
// Cada arco decide su aspecto; el contrato solo fija qué existe y qué recibe.
import type { ComponentProps, ComponentType, ReactNode } from "react"
import type { ArcUIAvisos } from "./contrato/avisos"
import type { ArcUICapas } from "./contrato/capas"
import type { ArcUIChat } from "./contrato/chat"
import type { ArcUIControles } from "./contrato/controles"
import type { ArcUIDatos } from "./contrato/datos"
import type { ArcUIElegir } from "./contrato/elegir"
import type { ArcUINavegacion } from "./contrato/navegacion"
import type { ArcUISitio, SeccionSitio } from "./contrato/sitio"

// El resto del catálogo de shadcn, por familia (src/ui/contrato/). Lo pidió Eder para usar las series en otras apps.
export type * from "./contrato/avisos"
export type * from "./contrato/capas"
export type * from "./contrato/chat"
export type * from "./contrato/controles"
export type * from "./contrato/datos"
export type * from "./contrato/elegir"
export type * from "./contrato/navegacion"
// Las piezas con las que se arma la web (src/ui/contrato/sitio.ts): ninguna página dibuja la forma de un arco a mano.
export type * from "./contrato/sitio"

export type ButtonVariant = "primary" | "secondary" | "ghost"
export type ButtonSize = "sm" | "md" | "lg"

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant | undefined
  size?: ButtonSize | undefined
  /** Renderiza el hijo (por ejemplo un <a> o <Link>) con el aspecto de botón */
  asChild?: boolean | undefined
}

export interface CardProps extends ComponentProps<"div"> {
  /** Tarjeta destacada: lleva el énfasis del arco (en Karen, la sombra dura) */
  highlight?: boolean | undefined
  /** Reacciona al pasar el mouse con el patrón del arco (en Karen, se encienden sus celdas) */
  reactive?: boolean | undefined
}

export interface InputProps extends ComponentProps<"input"> {
  invalid?: boolean | undefined
}

export interface TextareaProps extends ComponentProps<"textarea"> {
  invalid?: boolean | undefined
}

export interface FieldProps {
  label: ReactNode
  /** id del control, para enlazar la etiqueta */
  htmlFor?: string | undefined
  hint?: ReactNode | undefined
  /** Si hay error, reemplaza al hint */
  error?: ReactNode | undefined
  className?: string | undefined
  children: ReactNode
}

export type BadgeTone = "accent" | "muted" | "signal"

export interface BadgeProps extends ComponentProps<"span"> {
  tone?: BadgeTone | undefined
}

export interface DividerProps {
  /** Separador de sección con el patrón del arco (en Karen, fila de celdas encendidas) */
  emphasis?: boolean | undefined
  className?: string | undefined
}

export interface LoaderProps {
  /** Texto para lectores de pantalla */
  label?: string | undefined
  className?: string | undefined
}

export interface TextLinkProps extends ComponentProps<"a"> {
  /** Renderiza el hijo (por ejemplo <Link> de Next) con el aspecto de link */
  asChild?: boolean | undefined
}

export type TitleCardVariant = "accent" | "inverse" | "plain"

export interface TitleCardProps {
  /** El texto grande de la pantalla (puede ser kanji) */
  children: ReactNode
  /** Texto chico encima, por ejemplo 其ノ壹 o el nombre del arco */
  kicker?: ReactNode | undefined
  variant?: TitleCardVariant | undefined
  className?: string | undefined
}

export interface TabItem {
  value: string
  label: ReactNode
  content: ReactNode
}

export interface TabsProps {
  items: TabItem[]
  defaultValue?: string | undefined
  className?: string | undefined
}

export interface SelectOption {
  value: string
  label: ReactNode
}

export interface SelectProps {
  options: SelectOption[]
  placeholder?: string | undefined
  value?: string | undefined
  defaultValue?: string | undefined
  onValueChange?: ((value: string) => void) | undefined
  /** Para enviarlo en un <form> */
  name?: string | undefined
  id?: string | undefined
  invalid?: boolean | undefined
  disabled?: boolean | undefined
  className?: string | undefined
}

export interface DialogProps {
  /** El elemento que abre el diálogo (normalmente un Button) */
  trigger: ReactNode
  title: ReactNode
  description?: ReactNode | undefined
  children?: ReactNode | undefined
  open?: boolean | undefined
  onOpenChange?: ((open: boolean) => void) | undefined
}

/** Un link dentro de un grupo de la barra (R3 · B) */
export interface NavLinkHijo {
  href: string
  label: ReactNode
  /** Una línea que explica qué hay (los arcos con panel la muestran) */
  description?: ReactNode | undefined
  active?: boolean | undefined
}

export interface NavLinkItem {
  href: string
  label: ReactNode
  active?: boolean | undefined
  /** Si tiene hijos, es un grupo (La obra ▾): el arco lo muestra como menú. Los que no tienen menú los aplanan */
  children?: NavLinkHijo[] | undefined
  /** Un kanji que acompaña al link (en Hitagi, en vertical: 業, 作, 記, 話). Los arcos que no lo usan lo ignoran. */
  kanji?: string | undefined
  /** La sección a la que va: el arco puede sacar de aquí su propio kanji */
  seccion?: SeccionSitio | undefined
}

/** Componente de link que usa la barra (por defecto <a>; el sitio pasa el Link de next-intl) */
export type NavLinkComponent = ComponentType<{
  href: string
  className?: string | undefined
  onClick?: (() => void) | undefined
  children: ReactNode
}>

export interface NavBarProps {
  logo: ReactNode
  links: NavLinkItem[]
  /** A la derecha: selector de idioma, botón de contacto… */
  actions?: ReactNode | undefined
  LinkComponent?: NavLinkComponent | undefined
  /** Fija arriba al hacer scroll (por defecto sí) */
  sticky?: boolean | undefined
  className?: string | undefined
}

export interface BackdropProps {
  /** subtle: fondo de sección; bold: hero y momentos de golpe; off: estados vacíos y 404 (sin energía) */
  intensity?: "subtle" | "bold" | "off" | undefined
  /** Partes del patrón que se mueven solas */
  animated?: boolean | undefined
  /** Semilla del azar: cambia la disposición sin cambiar el estilo */
  seed?: number | undefined
  className?: string | undefined
  children?: ReactNode | undefined
}

export interface FigureProps {
  src: string
  alt: string
  /**
   * Tratamiento de la imagen, por frecuencia de uso:
   * main = el habitual (deja ver la imagen); accent = de vez en cuando; rare = poco, para variar
   */
  treatment?: "main" | "accent" | "rare" | undefined
  aspect?: "video" | "square" | "portrait" | undefined
  /** sizes de next/image */
  sizes?: string | undefined
  priority?: boolean | undefined
  className?: string | undefined
  /**
   * Textos alrededor de la imagen. `caption` (el pie) lo muestran todos los arcos, cada uno donde quiere; los
   * demás son opcionales y los arcos que no los usan los ignoran.
   * En Hitagi: `caption` es el subtítulo de la pantalla de cine o el pie del cartel, `kicker` va en la banda de
   * arriba (其ノ壹), `label` es el rótulo japonés vertical del cartel (作品) y `kanji` el que se sale del cuadro.
   */
  caption?: ReactNode | undefined
  kicker?: ReactNode | undefined
  label?: string | undefined
  kanji?: string | undefined
}

export interface IconCellProps {
  /** Un ícono (por ejemplo de Phosphor) */
  children: ReactNode
  /** Texto para lectores de pantalla */
  label: string
  size?: "sm" | "md" | "lg" | undefined
  className?: string | undefined
}

/** Las piezas del catálogo de shadcn que se sumaron después de las 17 originales */
export type ArcUICatalogo = ArcUIControles & ArcUIElegir & ArcUICapas & ArcUIAvisos & ArcUINavegacion & ArcUIDatos & ArcUIChat & ArcUISitio

/**
 * Las 17 piezas originales son obligatorias. Las del catálogo son opcionales mientras un arco no tenga
 * las suyas (hoy solo Karen las tiene todas); al sumarlas, el arco usa `satisfies ArcUICompleto`.
 */
export interface ArcUI extends Partial<ArcUICatalogo> {
  /** Fondo/patrón característico del arco, con el contenido encima */
  Backdrop: ComponentType<BackdropProps>
  Button: ComponentType<ButtonProps>
  Card: ComponentType<CardProps>
  Input: ComponentType<InputProps>
  Textarea: ComponentType<TextareaProps>
  Field: ComponentType<FieldProps>
  Badge: ComponentType<BadgeProps>
  Divider: ComponentType<DividerProps>
  Loader: ComponentType<LoaderProps>
  /** Imagen con el tratamiento del arco */
  Figure: ComponentType<FigureProps>
  /** Ícono destacado dentro de la forma del arco (en Karen, una celda encendida) */
  IconCell: ComponentType<IconCellProps>
  TextLink: ComponentType<TextLinkProps>
  TitleCard: ComponentType<TitleCardProps>
  Tabs: ComponentType<TabsProps>
  Select: ComponentType<SelectProps>
  Dialog: ComponentType<DialogProps>
  NavBar: ComponentType<NavBarProps>
}

/** Una serie con todas las piezas: las 17 originales y el catálogo completo */
export type ArcUICompleto = ArcUI & ArcUICatalogo
