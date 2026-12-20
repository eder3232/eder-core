// @eder3232/core: el núcleo de la marca eder3232. Lo que NO cambia cuando una web o una app se viste con otro
// sistema (Forge, Hitagi, Karen): el nombre, el lema, los contactos públicos y las redes. Encima van los sistemas,
// cada uno con su logo, su paleta y su voz.
//
// La fuente única es marca.json (también se exporta tal cual, para lo que no es JavaScript). Aquí van sus tipos y
// las funciones para usarla sin escribir enlaces a mano.
import datos from "./marca.json" with { type: "json" }

export type Idioma = "es" | "en"

export type Red = "youtube" | "tiktok" | "github" | "linkedin" | "facebook" | "instagram" | "x"

export interface PerfilRed {
  red: Red
  /** Cómo se escribe la red en pantalla */
  etiqueta: string
  usuario: string
  url: string
  /** activa: tiene contenido · reservada: el usuario es nuestro, pero está vacía */
  estado: "activa" | "reservada"
  /** Las principales se muestran (web, firmas, imágenes); las demás se guardan pero no se muestran */
  principal: boolean
}

export interface Marca {
  nombre: string
  /** El lema. No va dentro del logo ni de los íconos: va al lado o debajo */
  lema: Record<Idioma, string>
  /** La frase de la marca (el «bendito o maldito» de Four). Solo en español por ahora */
  frase: Partial<Record<Idioma, string>> & { es: string }
  /** Dato de trabajo: no se muestra por defecto (en público va el nombre de la marca) */
  persona: { nombre: string; nombreCompleto: string }
  web: string
  correo: string
  /** En formato internacional (E.164) */
  whatsapp: string
  ubicacion: { ciudad: string; pais: string; codigoPais: string }
  formato: {
    idiomas: Idioma[]
    idiomaPrincipal: Idioma
    zonaHoraria: string
    monedas: string[]
    monedaPrincipal: string
  }
  /** Quién firma el copyright. La licencia la decide cada proyecto */
  titular: string
  redes: PerfilRed[]
}

/** Los datos de la marca, tal cual están en marca.json (sin los comentarios) */
export const MARCA: Marca = datos as unknown as Marca

const idioma = (locale: string): Idioma => (MARCA.formato.idiomas.includes(locale as Idioma) ? (locale as Idioma) : MARCA.formato.idiomaPrincipal)

/** El lema en el idioma de la página (el idioma principal si no existe) */
export function lema(locale: string): string {
  return MARCA.lema[idioma(locale)]
}

/** La frase de la marca, con el idioma en que va (mientras no haya traducción, en español en todos los idiomas) */
export function frase(locale: string): { texto: string; idioma: Idioma } {
  const i = idioma(locale)
  const traducida = MARCA.frase[i]
  return traducida ? { texto: traducida, idioma: i } : { texto: MARCA.frase.es, idioma: "es" }
}

/** «eder3232 — Tecnología para un mundo mejor» */
export function nombreConLema(locale: string): string {
  return `${MARCA.nombre} — ${lema(locale)}`
}

/** Las redes que se muestran; con `todas`, también las que solo se guardan */
export function redes({ todas = false }: { todas?: boolean } = {}): PerfilRed[] {
  return MARCA.redes.filter((r) => todas || r.principal)
}

/** Una red por su nombre (aunque no sea principal) */
export function red(nombre: Red): PerfilRed | undefined {
  return MARCA.redes.find((r) => r.red === nombre)
}

/** El enlace de WhatsApp (wa.me), con un mensaje ya escrito si se da */
export function whatsappLink(texto?: string): string {
  const numero = MARCA.whatsapp.replace(/\D/g, "")
  return texto ? `https://wa.me/${numero}?text=${encodeURIComponent(texto)}` : `https://wa.me/${numero}`
}

/** El enlace mailto: al correo público, con asunto y cuerpo si se dan */
export function mailto({ asunto, cuerpo }: { asunto?: string; cuerpo?: string } = {}): string {
  const q = new URLSearchParams()
  if (asunto) q.set("subject", asunto)
  if (cuerpo) q.set("body", cuerpo)
  // URLSearchParams escribe los espacios como «+»: los clientes de correo los esperan como %20
  const query = q.toString().replace(/\+/g, "%20")
  return `mailto:${MARCA.correo}${query ? `?${query}` : ""}`
}

/** «© 2026 eder3232», o «© 2024–2026 eder3232» si se da el año de inicio */
export function copyright({ desde, hasta = new Date().getFullYear() }: { desde?: number; hasta?: number } = {}): string {
  const anios = desde && desde < hasta ? `${desde}–${hasta}` : `${hasta}`
  return `© ${anios} ${MARCA.titular}`
}

/** Los datos para Google (schema.org Person): la marca, el lema y las redes que se muestran */
export function jsonLd(locale: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: MARCA.nombre,
    alternateName: MARCA.persona.nombre,
    url: MARCA.web,
    email: MARCA.correo,
    description: `${lema(locale)}.`,
    address: {
      "@type": "PostalAddress",
      addressLocality: MARCA.ubicacion.ciudad,
      addressCountry: MARCA.ubicacion.codigoPais,
    },
    sameAs: redes().map((r) => r.url),
  }
}
