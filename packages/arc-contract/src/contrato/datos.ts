// Contrato de la familia «datos»: tablas, gráficos, imágenes, carruseles, paneles y filas de lista.
// Cada arco decide el aspecto; aquí solo se fija qué existe y qué recibe.
import type { ComponentType, JSX, ReactNode } from "react"

export type RowKey = string | number

export interface TableColumn<T> {
  /** Identificador de la columna (también se usa para ordenar) */
  key: string
  header: ReactNode
  cell: (row: T) => ReactNode
  /** Peso del ancho, como fracción del total (por defecto 1) */
  width?: number | undefined
  align?: "start" | "end" | undefined
  /** Columna destacada: cifras o lo principal de la fila (en Karen, la letra de títulos) */
  emphasis?: boolean | undefined
}

export interface TableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => RowKey
  /** Título de la tabla para lectores de pantalla (y visible si el arco lo dibuja) */
  caption?: ReactNode | undefined
  className?: string | undefined
}

export interface DataTableColumn<T> extends TableColumn<T> {
  /** Valor con el que se ordena; sin esto, la columna no se ordena */
  sortValue?: ((row: T) => string | number) | undefined
}

export interface DataTableSort {
  key: string
  direction: "asc" | "desc"
}

/** Tabla con filtro, orden por columna, selección de filas y paginación (todo en el cliente) */
export interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => RowKey
  /** Texto de cada fila donde busca el filtro; sin esto no hay filtro */
  filterText?: ((row: T) => string) | undefined
  filterPlaceholder?: string | undefined
  /** Casillas para elegir filas */
  selectable?: boolean | undefined
  selected?: RowKey[] | undefined
  defaultSelected?: RowKey[] | undefined
  onSelectedChange?: ((keys: RowKey[]) => void) | undefined
  /** Nombre de la fila para la casilla («Elegir …») */
  rowLabel?: ((row: T) => string) | undefined
  defaultSort?: DataTableSort | undefined
  /** Filas por página (por defecto 5) */
  pageSize?: number | undefined
  emptyMessage?: ReactNode | undefined
  /** Textos de la interfaz (por defecto en español) */
  labels?: {
    selected?: ((count: number) => ReactNode) | undefined
    page?: ((page: number, pages: number) => ReactNode) | undefined
    previous?: string | undefined
    next?: string | undefined
    selectAll?: string | undefined
  }
  caption?: ReactNode | undefined
  className?: string | undefined
}

export interface ChartSeries {
  /** Clave del valor en cada dato */
  key: string
  label: string
  type: "bar" | "line"
}

/** Gráfico de barras y líneas sobre una misma categoría (semanas, meses…) */
export interface ChartProps {
  data: Record<string, string | number>[]
  /** Clave de la categoría del eje horizontal */
  xKey: string
  series: ChartSeries[]
  title?: ReactNode | undefined
  /** Cifra destacada junto al título */
  total?: ReactNode | undefined
  /** Formato de los valores en el tooltip */
  format?: ((value: number) => string) | undefined
  /** Índice del dato destacado (por defecto el último) */
  highlight?: number | undefined
  /** Alto en px (por defecto 208) */
  height?: number | undefined
  className?: string | undefined
}

export interface AvatarProps {
  src?: string | undefined
  alt: string
  /** Iniciales que se muestran si no hay foto o no carga */
  fallback: string
  status?: "online" | "offline" | undefined
  /** Texto del estado para lectores de pantalla */
  statusLabel?: string | undefined
  size?: "sm" | "md" | "lg" | undefined
  className?: string | undefined
}

export interface AspectRatioProps {
  /** Ancho entre alto (16 / 9, 1, 4 / 5…) */
  ratio: number
  /** Normalmente una imagen con object-cover */
  children: ReactNode
  /** Rótulo sobre la imagen (por ejemplo la proporción) */
  label?: ReactNode | undefined
  className?: string | undefined
}

export interface CarouselSlide {
  id: string
  content: ReactNode
  /** Texto sobre la diapositiva */
  caption?: ReactNode | undefined
}

export interface CarouselProps {
  slides: CarouselSlide[]
  /** Vuelve al inicio después de la última (por defecto sí) */
  loop?: boolean | undefined
  aspect?: "video" | "square" | "portrait" | undefined
  /** Nombre del carrusel para lectores de pantalla */
  label?: string | undefined
  labels?: { previous?: string; next?: string; goTo?: (n: number) => string }
  className?: string | undefined
}

export interface ResizablePanelItem {
  id: string
  content: ReactNode
  /** Tamaño inicial en % */
  defaultSize?: number | undefined
  /** Tamaño mínimo en % */
  minSize?: number | undefined
}

export interface ResizableProps {
  panels: ResizablePanelItem[]
  orientation?: "horizontal" | "vertical" | undefined
  /** Tamaños en % por id de panel, cada vez que cambian */
  onLayoutChange?: ((sizes: Record<string, number>) => void) | undefined
  className?: string | undefined
}

/** Fila de lista: ícono, título, descripción y una acción */
export interface ItemProps {
  /** Un ícono (por ejemplo de Phosphor) */
  media?: ReactNode | undefined
  title: ReactNode
  description?: ReactNode | undefined
  /** A la derecha: un botón o un link */
  action?: ReactNode | undefined
  className?: string | undefined
}

export interface ArcUIDatos {
  Table: <T>(props: TableProps<T>) => JSX.Element
  DataTable: <T>(props: DataTableProps<T>) => JSX.Element
  Chart: ComponentType<ChartProps>
  Avatar: ComponentType<AvatarProps>
  AspectRatio: ComponentType<AspectRatioProps>
  Carousel: ComponentType<CarouselProps>
  Resizable: ComponentType<ResizableProps>
  Item: ComponentType<ItemProps>
}
