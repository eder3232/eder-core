// Contrato de la familia «elegir»: buscar en una lista, lanzar comandos, poner fechas, soltar archivos y llenar formularios.
// Cada arco decide el aspecto; aquí solo se fija qué existe y qué recibe.
import type { Locale } from "date-fns"
import type { ComponentType, ReactNode } from "react"

export interface ComboboxOption {
  value: string
  label: ReactNode
  /** Texto con el que se busca la opción (por defecto, el label si es texto, o el value) */
  textValue?: string | undefined
  /** Palabras extra que también la encuentran («ventas» encuentra «CRM») */
  keywords?: string[] | undefined
  disabled?: boolean | undefined
}

export interface ComboboxProps {
  options: ComboboxOption[]
  value?: string | undefined
  defaultValue?: string | undefined
  onValueChange?: ((value: string) => void) | undefined
  /** Texto del disparador cuando no hay nada elegido */
  placeholder?: string | undefined
  searchPlaceholder?: string | undefined
  /** Lo que se muestra cuando la búsqueda no encuentra nada */
  emptyText?: ReactNode | undefined
  /** Para enviarlo en un <form> (va en un input oculto) */
  name?: string | undefined
  id?: string | undefined
  disabled?: boolean | undefined
  className?: string | undefined
}

export interface CommandItem {
  value: string
  label: ReactNode
  /** Un ícono (por ejemplo de Phosphor) */
  icon?: ReactNode | undefined
  /** Atajo que se muestra a la derecha, solo como texto («G I», «Ctrl ,») */
  shortcut?: string | undefined
  textValue?: string | undefined
  keywords?: string[] | undefined
  disabled?: boolean | undefined
  onSelect?: (() => void) | undefined
}

export interface CommandGroup {
  heading?: ReactNode | undefined
  items: CommandItem[]
}

/** Paleta de comandos en línea: un buscador y la lista filtrada, que se recorre con las flechas */
export interface CommandProps {
  groups: CommandGroup[]
  /** Se llama con el value del ítem elegido (además del onSelect del ítem) */
  onSelect?: ((value: string) => void) | undefined
  placeholder?: string | undefined
  emptyText?: ReactNode | undefined
  /** Para lectores de pantalla */
  label?: string | undefined
  className?: string | undefined
}

export interface CalendarProps {
  /** Día elegido (modo de un solo día) */
  selected?: Date | undefined
  defaultSelected?: Date | undefined
  onSelect?: ((date: Date | undefined) => void) | undefined
  /** Mes que se muestra al abrir (por defecto, el del día elegido o el actual) */
  defaultMonth?: Date | undefined
  /** Días que no se pueden elegir */
  disabled?: ((date: Date) => boolean) | undefined
  /** Idioma de date-fns (por defecto, español) */
  locale?: Locale | undefined
  className?: string | undefined
}

export interface DatePickerProps {
  value?: Date | undefined
  defaultValue?: Date | undefined
  onValueChange?: ((date: Date | undefined) => void) | undefined
  /** Texto del disparador cuando no hay fecha */
  placeholder?: string | undefined
  disabled?: boolean | undefined
  /** Días que no se pueden elegir */
  disabledDates?: ((date: Date) => boolean) | undefined
  locale?: Locale | undefined
  /** Para enviarlo en un <form>: la fecha va como AAAA-MM-DD en un input oculto */
  name?: string | undefined
  id?: string | undefined
  className?: string | undefined
}

export interface DropzoneProps {
  /** Tipos aceptados, como en react-dropzone: { "image/*": [] } */
  accept?: Record<string, string[]> | undefined
  /** Máximo de archivos en la lista; los nuevos reemplazan a los más viejos */
  maxFiles?: number | undefined
  /** Tamaño máximo por archivo, en bytes */
  maxSize?: number | undefined
  multiple?: boolean | undefined
  files?: File[] | undefined
  defaultFiles?: File[] | undefined
  onFilesChange?: ((files: File[]) => void) | undefined
  /** Archivos que no pasaron (tipo o tamaño) */
  onReject?: ((files: File[]) => void) | undefined
  title?: ReactNode | undefined
  description?: ReactNode | undefined
  /** Mientras se arrastra encima */
  activeText?: ReactNode | undefined
  /** Aviso cuando algo no pasa (siempre con ícono) */
  rejectText?: ReactNode | undefined
  disabled?: boolean | undefined
  className?: string | undefined
}

/** Un campo del formulario. El formulario lo dibuja con la etiqueta, el control y su error. */
export interface FormField {
  name: string
  label: ReactNode
  type?: "text" | "email" | "tel" | "url" | "password" | "textarea" | undefined
  placeholder?: string | undefined
  defaultValue?: string | undefined
  /** Obligatorio; si es texto, es el mensaje de error */
  required?: boolean | string | undefined
  /** Devuelve el mensaje de error, o nada si el valor pasa */
  validate?: ((value: string, values: Record<string, string>) => string | undefined) | undefined
  hint?: ReactNode | undefined
  autoComplete?: string | undefined
}

/**
 * Formulario declarativo: recibe los campos y valida al enviar (obligatorios, correo y `validate`).
 * Los errores se muestran con el movimiento de error del arco (en Karen, el temblor y la voltereta del ícono).
 * Si `onSubmit` devuelve (o resuelve) un texto, es un error del formulario entero; si no, se muestra `successMessage`.
 */
export interface FormProps {
  fields: FormField[]
  onSubmit: (values: Record<string, string>) => void | string | Promise<void | string>
  submitLabel?: ReactNode | undefined
  /** Texto del botón mientras se envía */
  pendingLabel?: ReactNode | undefined
  successMessage?: ReactNode | undefined
  /** Mensaje para un obligatorio vacío que no trae el suyo */
  requiredMessage?: string | undefined
  /** Mensaje para un correo que no tiene forma de correo */
  emailMessage?: string | undefined
  /** Contenido extra antes del botón (una nota, una casilla de términos) */
  children?: ReactNode | undefined
  className?: string | undefined
}

export interface ArcUIElegir {
  /** Select con búsqueda */
  Combobox: ComponentType<ComboboxProps>
  /** Paleta de comandos */
  Command: ComponentType<CommandProps>
  Calendar: ComponentType<CalendarProps>
  /** Selector de fecha: un disparador que abre el calendario */
  DatePicker: ComponentType<DatePickerProps>
  /** Zona para soltar archivos */
  Dropzone: ComponentType<DropzoneProps>
  Form: ComponentType<FormProps>
}
