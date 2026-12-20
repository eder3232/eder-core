// Contrato de la familia «controles»: lo que se marca, se desliza, se aprieta o se escribe en una casilla.
// Cada arco decide el aspecto; aquí solo se fija qué existe y qué recibe.
import type { ComponentProps, ComponentType, ReactNode } from "react"
import type { SelectOption } from "../index"

export interface CheckboxProps {
  /** Texto al lado de la casilla (si no hay, pasa aria-label) */
  label?: ReactNode | undefined
  checked?: boolean | undefined
  defaultChecked?: boolean | undefined
  onCheckedChange?: ((checked: boolean) => void) | undefined
  name?: string | undefined
  value?: string | undefined
  id?: string | undefined
  disabled?: boolean | undefined
  required?: boolean | undefined
  "aria-label"?: string | undefined
  className?: string | undefined
}

export interface RadioOption extends SelectOption {
  disabled?: boolean | undefined
}

export interface RadioGroupProps {
  options: RadioOption[]
  value?: string | undefined
  defaultValue?: string | undefined
  onValueChange?: ((value: string) => void) | undefined
  name?: string | undefined
  orientation?: "vertical" | "horizontal" | undefined
  disabled?: boolean | undefined
  "aria-label"?: string | undefined
  className?: string | undefined
}

export interface SwitchProps {
  /** Texto al lado del interruptor (si no hay, pasa aria-label) */
  label?: ReactNode | undefined
  checked?: boolean | undefined
  defaultChecked?: boolean | undefined
  onCheckedChange?: ((checked: boolean) => void) | undefined
  name?: string | undefined
  id?: string | undefined
  disabled?: boolean | undefined
  "aria-label"?: string | undefined
  /** Textos dentro del riel, para los arcos que los dibujan (en Karen: «¡YA!» y «OFF») */
  onText?: string | undefined
  offText?: string | undefined
  className?: string | undefined
}

export interface SliderProps {
  value?: number[] | undefined
  defaultValue?: number[] | undefined
  onValueChange?: ((value: number[]) => void) | undefined
  /** Al soltar el thumb */
  onValueCommit?: ((value: number[]) => void) | undefined
  min?: number | undefined
  max?: number | undefined
  step?: number | undefined
  name?: string | undefined
  disabled?: boolean | undefined
  /** Nombre del valor para lectores de pantalla (un rango lleva uno por thumb) */
  "aria-label"?: string | undefined
  className?: string | undefined
}

export type ToggleSize = "sm" | "md"

export interface ToggleProps extends Omit<ComponentProps<"button">, "value" | "defaultValue"> {
  pressed?: boolean | undefined
  defaultPressed?: boolean | undefined
  onPressedChange?: ((pressed: boolean) => void) | undefined
  size?: ToggleSize | undefined
}

export interface ToggleGroupItem {
  value: string
  /** Ícono o texto del botón */
  label: ReactNode
  /** Obligatorio si `label` es solo un ícono */
  "aria-label"?: string | undefined
  disabled?: boolean | undefined
}

interface ToggleGroupBase {
  items: ToggleGroupItem[]
  disabled?: boolean | undefined
  "aria-label"?: string | undefined
  className?: string | undefined
}

/** single: una sola opción (como un segmentado); multiple: varias a la vez (formato de texto) */
export type ToggleGroupProps =
  | (ToggleGroupBase & {
      type: "single"
      value?: string | undefined
      defaultValue?: string | undefined
      onValueChange?: ((value: string) => void) | undefined
    })
  | (ToggleGroupBase & {
      type: "multiple"
      value?: string[] | undefined
      defaultValue?: string[] | undefined
      onValueChange?: ((value: string[]) => void) | undefined
    })

export interface LabelProps extends ComponentProps<"label"> {
  /** Marca el campo como obligatorio */
  required?: boolean | undefined
}

export interface NativeSelectProps extends Omit<ComponentProps<"select">, "children"> {
  options: RadioOption[]
  placeholder?: string | undefined
  invalid?: boolean | undefined
}

export interface InputOTPProps {
  /** Cantidad de casillas */
  length?: number | undefined
  value?: string | undefined
  defaultValue?: string | undefined
  onChange?: ((value: string) => void) | undefined
  /** Cuando se llenan todas las casillas */
  onComplete?: ((value: string) => void) | undefined
  /** Solo dígitos por defecto; pasa "text" para aceptar letras */
  mode?: "numeric" | "text" | undefined
  name?: string | undefined
  id?: string | undefined
  disabled?: boolean | undefined
  invalid?: boolean | undefined
  "aria-label"?: string | undefined
  className?: string | undefined
}

/** Un agregado del campo: ícono, texto fijo (https://), un atajo o un botón */
export type InputGroupAddon =
  | { type: "icon"; icon: ReactNode }
  | { type: "text"; text: ReactNode }
  | { type: "kbd"; keys: string }
  | { type: "button"; label: ReactNode; onClick?: () => void; "aria-label"?: string | undefined }

export interface InputGroupProps extends Omit<ComponentProps<"input">, "prefix"> {
  /** Agregados antes del texto, en orden */
  start?: InputGroupAddon[] | undefined
  /** Agregados después del texto, en orden */
  end?: InputGroupAddon[] | undefined
  invalid?: boolean | undefined
  /** className va al contenedor; el resto de props, al input */
  className?: string | undefined
}

export interface ButtonGroupItem {
  label: ReactNode
  onClick?: (() => void) | undefined
  /** La acción principal del grupo (va destacada) */
  primary?: boolean | undefined
  "aria-label"?: string | undefined
  disabled?: boolean | undefined
}

export interface ButtonGroupProps {
  items: ButtonGroupItem[]
  /** Todo el grupo con el aspecto principal (botón partido: la acción y su menú) */
  variant?: "default" | "primary" | undefined
  "aria-label"?: string | undefined
  className?: string | undefined
}

export interface KbdProps extends ComponentProps<"kbd"> {
  /** Se dibuja apretada (por ejemplo, mientras el usuario aprieta esa tecla) */
  pressed?: boolean | undefined
}

export interface ArcUIControles {
  Checkbox: ComponentType<CheckboxProps>
  RadioGroup: ComponentType<RadioGroupProps>
  Switch: ComponentType<SwitchProps>
  Slider: ComponentType<SliderProps>
  Toggle: ComponentType<ToggleProps>
  ToggleGroup: ComponentType<ToggleGroupProps>
  Label: ComponentType<LabelProps>
  NativeSelect: ComponentType<NativeSelectProps>
  InputOTP: ComponentType<InputOTPProps>
  InputGroup: ComponentType<InputGroupProps>
  ButtonGroup: ComponentType<ButtonGroupProps>
  Kbd: ComponentType<KbdProps>
}
