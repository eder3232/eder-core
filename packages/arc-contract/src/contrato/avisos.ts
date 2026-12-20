// Contrato de la familia «avisos»: lo que el sistema le cuenta a la persona
// (un aviso en la página, un toast, cuánto falta, que algo carga o que no hay nada).
// Cada arco decide el aspecto; aquí solo se fija qué existe y qué recibe.
import type { ComponentProps, ComponentType, ReactNode } from "react"

/** info: dato neutro · success: algo salió bien · error: algo falló (siempre con ícono, nunca solo el color) */
export type AlertTone = "info" | "success" | "error"

export interface AlertProps extends Omit<ComponentProps<"div">, "title"> {
  tone?: AlertTone | undefined
  title: ReactNode
  /** Texto debajo del título */
  children?: ReactNode | undefined
  /** Reemplaza el ícono del tono */
  icon?: ReactNode | undefined
}

export type ToastTone = AlertTone

/** Lo que recibe toast(): el mismo contenido que un Alert, más cuánto dura */
export interface ToastInput {
  title: ReactNode
  description?: ReactNode | undefined
  tone?: ToastTone | undefined
  /** En milisegundos (por defecto 4000) */
  duration?: number | undefined
  /** Para reemplazar un toast que ya está en pantalla */
  id?: string | number | undefined
  /** Solo si la página tiene un <Toaster id> propio; lo normal es un solo Toaster por app */
  toasterId?: string | undefined
}

export interface ToasterProps {
  position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" | undefined
  /** Para tener un Toaster aparte (por ejemplo, en un manual o una demo) */
  id?: string | undefined
}

export interface ProgressProps {
  /** De 0 a `max` */
  value: number
  max?: number | undefined
  /** Texto encima de la barra; si no hay, pasa aria-label */
  label?: ReactNode | undefined
  /** Muestra el porcentaje a la derecha de la etiqueta */
  showValue?: boolean | undefined
  "aria-label"?: string | undefined
  className?: string | undefined
}

export interface SkeletonProps extends ComponentProps<"div"> {
  /** block: líneas y bloques de texto · media: la imagen o el avatar de una tarjeta. El tamaño va por className. */
  shape?: "block" | "media" | undefined
}

export interface EmptyProps {
  title: ReactNode
  description?: ReactNode | undefined
  /** La salida: normalmente un Button */
  action?: ReactNode | undefined
  /** Reemplaza la ilustración del arco */
  icon?: ReactNode | undefined
  className?: string | undefined
}

export interface ArcUIAvisos {
  /** Aviso en la página */
  Alert: ComponentType<AlertProps>
  /** Donde aparecen los toasts: uno por app */
  Toaster: ComponentType<ToasterProps>
  /** Lanza un toast con el estilo del arco; devuelve su id */
  toast: (t: ToastInput) => string | number
  Progress: ComponentType<ProgressProps>
  Skeleton: ComponentType<SkeletonProps>
  /** Estado vacío: sin resultados, sin datos */
  Empty: ComponentType<EmptyProps>
}
