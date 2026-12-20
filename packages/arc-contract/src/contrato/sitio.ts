// Contrato de la familia «sitio»: las piezas con las que se arma eder3232.com. Nada de la web dibuja la forma
// de un arco a mano (bordes, barras, números, el logo): la pide aquí y cada arco decide cómo se ve.
// Así cambiar de arco no deja restos del anterior. Ver docs/web/cambiar-de-arco.md.
import type { ComponentProps, ComponentType, ReactNode } from "react"

/**
 * Las secciones de la web, por su nombre. Los arcos que decoran cada sección (Hitagi, con su rótulo japonés en
 * vertical y el kanji de la navegación) lo sacan de aquí; los que no, lo ignoran.
 */
export type SeccionSitio =
  | "inicio"
  | "productos"
  | "proyectos"
  | "quienSoy"
  | "laboratorio"
  | "posts"
  | "contacto"
  | "sobreMi"
  | "episodios"
  | "epitafio"
  | "caso"
  | "herramientas"
  | "encargos"
  | "portfolio"
  | "oficio"
  | "libros"
  | "tiktok"

export interface LogoProps {
  /** horizontal: la barra y el footer · isotipo: donde no cabe el nombre */
  variant?: "horizontal" | "isotipo" | undefined
  className?: string | undefined
}

/** Un bloque de la página con el separador del arco */
export interface SectionProps extends ComponentProps<"section"> {
  /** Dónde va el separador: arriba (por defecto), abajo o ninguno */
  separator?: "top" | "bottom" | "none" | undefined
}

/**
 * El tamaño de un encabezado: page = el título de una página · shout = un llamado grande (contacto) ·
 * section = una sección de la home · group = un grupo dentro de una página (los tipos del portafolio)
 */
export type HeadingSize = "page" | "shout" | "section" | "group"

/** El encabezado de una sección: el rótulo, el título y la bajada */
export interface SectionHeaderProps {
  seccion?: SeccionSitio | undefined
  /** Orden de la sección en la página (1, 2…): los arcos que numeran (其ノ壹) lo usan */
  n?: number | undefined
  /** Texto chico encima del título */
  kicker?: ReactNode | undefined
  title: ReactNode
  subtitle?: ReactNode | undefined
  /** Por defecto, section */
  size?: HeadingSize | undefined
  /** Título largo que conviene cortar en líneas cortas (22 caracteres) */
  narrow?: boolean | undefined
  /** La etiqueta del título (por defecto h1 si size es page, si no h2) */
  as?: "h1" | "h2" | "h3" | "h4" | undefined
  className?: string | undefined
}

/** La portada de una página interior: el fondo del arco, el encabezado y lo que vaya debajo (un índice) */
export interface PageHeaderProps extends Omit<SectionHeaderProps, "size" | "as"> {
  /** Lo que va antes del encabezado (por ejemplo el logo, en una página sin barra) */
  before?: ReactNode | undefined
  /** Lo que va debajo de la bajada (un segundo párrafo, un índice, dos puertas) */
  children?: ReactNode | undefined
  /** normal: max-w-sitio (crece en 2K/4K) · narrow: max-w-3xl (posts, /tiktok) */
  width?: "normal" | "narrow" | undefined
  /** La página no tiene la barra del sitio encima: el encabezado no deja su espacio */
  noNavbar?: boolean | undefined
}

/** Un párrafo destacado: la bio, la presentación de un caso */
export type LeadProps = ComponentProps<"div">

/** El número de un paso (1, 2, 3…) con la numeración del arco */
export interface StepNumberProps {
  n: number
  /** sm: dentro de una tarjeta · lg: al costado de un paso largo */
  size?: "sm" | "lg" | undefined
  className?: string | undefined
}

/** El resultado de enviar un formulario, al lado del botón */
export interface FormMessageProps {
  tone: "success" | "error"
  children: ReactNode
}

/** Un link en forma de pastilla: el índice de una página, una red social con su nombre */
export interface ChipProps extends ComponentProps<"a"> {
  /** Renderiza el hijo (un Link) con el aspecto de pastilla */
  asChild?: boolean | undefined
}

/** Un link que es solo un ícono (las redes sociales): el nombre va para lectores de pantalla */
export interface IconLinkProps extends ComponentProps<"a"> {
  label: string
  children: ReactNode
}

/** Una captura con su tamaño real (posts y galerías): se puede abrir en grande */
export interface ScreenshotProps {
  src: string
  alt: string
  width: number
  height: number
  sizes?: string | undefined
  /** Si se pasa, la captura es un link (por ejemplo, a la imagen en grande) */
  href?: string | undefined
  caption?: ReactNode | undefined
  className?: string | undefined
}

/** Un comentario de un post */
export interface CommentProps {
  author: ReactNode
  /** La fecha ya formateada, y la ISO para el <time> */
  date: { label: string; iso: string }
  children: ReactNode
}

/** Un link a otra página en una lista: título, detalle y a dónde va */
export interface ListLinkProps {
  title: ReactNode
  /** Al lado del título, más tenue (el cliente) */
  meta?: ReactNode | undefined
  description?: ReactNode | undefined
  /** El link (un Link de next-intl o un <a>), que envuelve todo */
  children: (content: ReactNode, className: string) => ReactNode
}

/** La franja de fotos de /sobre-mi: se desliza con el dedo, cada foto conserva su proporción */
export interface PhotoStripProps {
  photos: { src: string; alt: string; w: number; h: number }[]
  labels: { previous: string; next: string }
}

/** Un enlace del hero: a dónde va y qué dice */
export interface HeroAction {
  href: string
  label: ReactNode
  /** Abre en otra pestaña */
  external?: boolean | undefined
}

/** Lo de la marca madre que va en el hero (@eder3232/core): el arco decide cómo se ve, no qué dice */
export interface HeroMarca {
  nombre: string
  lema: string
  frase: string
  /** Idioma de la frase (puede ser distinto del de la página mientras no esté traducida) */
  fraseIdioma: string
}

/**
 * El hero de la home: la marca madre (nombre, lema y frase) con el arte del arco, y un solo enlace tranquilo a la
 * obra (el tono base de la marca: nada de venta en la portada). Desde 0.2.0 (2026-12-20) no recibe la voz del arco
 * (kicker, line, punch, sub), ni el llamado a WhatsApp, ni la pista del arte: el hero dice lo que dice el núcleo.
 */
export interface HeroProps {
  marca: HeroMarca
  /** El enlace a la obra («Ver la obra») */
  obra: HeroAction
}

/**
 * Una cita: la frase, una palabra o columna en japonés que la acompaña y, si se sabe, quién la dijo. `ja` puede ser la
 * frase original o una palabra que la resume (nunca una frase inventada atribuida a alguien).
 */
export interface CitaProps {
  ja: ReactNode
  /** Quién la dijo (y dónde), debajo de la frase */
  autor?: ReactNode | undefined
  children: ReactNode
  className?: string | undefined
}

export interface ArcUISitio {
  Logo: ComponentType<LogoProps>
  Section: ComponentType<SectionProps>
  SectionHeader: ComponentType<SectionHeaderProps>
  PageHeader: ComponentType<PageHeaderProps>
  Lead: ComponentType<LeadProps>
  StepNumber: ComponentType<StepNumberProps>
  FormMessage: ComponentType<FormMessageProps>
  Chip: ComponentType<ChipProps>
  IconLink: ComponentType<IconLinkProps>
  Screenshot: ComponentType<ScreenshotProps>
  Comment: ComponentType<CommentProps>
  ListLink: ComponentType<ListLinkProps>
  PhotoStrip: ComponentType<PhotoStripProps>
  Hero: ComponentType<HeroProps>
  Cita: ComponentType<CitaProps>
}
