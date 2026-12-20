// Contrato de la familia «chat»: las piezas para conversar con una persona o con un agente
// (mensajes, burbujas, la lista que se pega abajo, adjuntos, marcadores, la traza de un agente,
// bloques de código y preguntas paso a paso). Cada arco decide el aspecto; aquí solo se fija qué existe y qué recibe.
import type { ComponentType, ReactNode } from "react"

/** start: el que contesta (la marca, el asistente) · end: la persona que escribe */
export type MessageAlign = "start" | "end"

export interface MessageAction {
  label: string
  icon: ReactNode
  onClick?: (() => void) | undefined
  /** Si se pasa, la acción copia este texto y confirma con un check */
  copy?: string | undefined
}

export interface MessageProps {
  align?: MessageAlign | undefined
  author: ReactNode
  /** Un texto corto (la inicial) o una imagen; el arco decide la forma del marco */
  avatar?: ReactNode | undefined
  time?: ReactNode | undefined
  children: ReactNode
  /** Acciones del pie: copiar, me gusta… */
  actions?: MessageAction[] | undefined
  /** El mensaje lleva el énfasis del arco (en Karen, el panel amarillo con sombra). Por defecto, los de `start` */
  highlight?: boolean | undefined
  className?: string | undefined
}

export interface BubbleProps {
  /** sent: lo que envía la persona (va a la derecha) · received: lo que recibe */
  variant?: "sent" | "received" | undefined
  children: ReactNode
  className?: string | undefined
}

export interface MessageScrollerProps {
  /** Los mensajes, en orden; cada hijo cuenta como un mensaje para avisar de los nuevos */
  children: ReactNode
  /** Se queda abajo cuando llegan mensajes, salvo que la persona haya subido (por defecto sí) */
  stickToBottom?: boolean | undefined
  /** Nombre de la conversación para lectores de pantalla */
  label?: string | undefined
  /** Texto del aviso: con mensajes nuevos sin ver, o sin ellos */
  newLabel?: ((n: number) => string) | undefined
  latestLabel?: string | undefined
  /** El alto lo pone el contenedor (por ejemplo, h-80) */
  className?: string | undefined
}

export type AttachmentStatus = "idle" | "uploading" | "processing" | "error" | "done"

export interface AttachmentProps {
  name: string
  /** Peso ya formateado: «240 KB» */
  size?: string | undefined
  status?: AttachmentStatus | undefined
  /** De 0 a 100, mientras sube; sin él, el avance es indeterminado */
  progress?: number | undefined
  /** URL de una miniatura; si no hay, va el ícono */
  thumbnail?: string | undefined
  icon?: ReactNode | undefined
  /** Mensaje del error (reemplaza el texto por defecto) */
  error?: ReactNode | undefined
  onRemove?: (() => void) | undefined
  onRetry?: (() => void) | undefined
  /** Textos de cada estado (el de `done` va junto al peso) */
  statusLabels?: Partial<Record<AttachmentStatus, string>> | undefined
  className?: string | undefined
}

/** date: separador de fecha · new: desde aquí, mensajes sin leer · event: algo del sistema (alguien entró) */
export type MarkerVariant = "date" | "new" | "event"

export interface MarkerProps {
  variant?: MarkerVariant | undefined
  children: ReactNode
  /** Para `event` */
  icon?: ReactNode | undefined
  className?: string | undefined
}

export type TraceStatus = "done" | "running" | "error" | "pending"

export interface TraceStep {
  title: ReactNode
  status: TraceStatus
  /** Cuánto tardó, ya formateado: «0,8 s» */
  duration?: ReactNode | undefined
  /** El detalle plegable; sin él, el paso no se despliega */
  detail?: ReactNode | undefined
  /** Por defecto abre desplegado solo el paso con error */
  defaultOpen?: boolean | undefined
}

export interface TraceProps {
  steps: TraceStep[]
  /** Nombre de cada estado para lectores de pantalla */
  statusLabels?: Partial<Record<TraceStatus, string>> | undefined
  className?: string | undefined
}

export interface CodeBlockProps {
  code: string
  /** Se muestra en el encabezado («Python») */
  language?: string | undefined
  filename?: string | undefined
  /** Números de línea (por defecto sí) */
  lineNumbers?: boolean | undefined
  copyLabel?: string | undefined
  copiedLabel?: string | undefined
  className?: string | undefined
}

export interface QuestionOption {
  value: string
  label: ReactNode
}

export interface Question {
  question: ReactNode
  options: QuestionOption[]
}

export interface QuestionnaireLabels {
  progress: (n: number, total: number) => string
  previous: string
  skip: string
  next: string
  submit: string
  restart: string
}

export interface QuestionnaireProps {
  questions: Question[]
  /** Las respuestas en el orden de las preguntas (null si la saltó) */
  onSubmit?: ((answers: (string | null)[]) => void) | undefined
  /** Se puede saltar una pregunta (por defecto sí) */
  allowSkip?: boolean | undefined
  /** Lo que se muestra al terminar */
  done?: ReactNode | undefined
  labels?: Partial<QuestionnaireLabels> | undefined
  className?: string | undefined
}

export interface ArcUIChat {
  Message: ComponentType<MessageProps>
  Bubble: ComponentType<BubbleProps>
  MessageScroller: ComponentType<MessageScrollerProps>
  Attachment: ComponentType<AttachmentProps>
  Marker: ComponentType<MarkerProps>
  Trace: ComponentType<TraceProps>
  CodeBlock: ComponentType<CodeBlockProps>
  Questionnaire: ComponentType<QuestionnaireProps>
}
