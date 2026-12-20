import { describe, expect, it } from "vitest"
import crudo from "./marca.json" with { type: "json" }
import { copyright, frase, jsonLd, lema, MARCA, mailto, nombreConLema, red, redes, whatsappLink } from "./index"

// Pruebas de conformidad: marca.json tiene la forma que prometen los tipos y solo lleva lo que ya es público.
// Corren antes de cada publicación (npm no borra versiones pasadas las 72 horas).

const texto = JSON.stringify(crudo)

describe("marca.json · solo lo público", () => {
  it("no lleva correos personales: solo el del dominio de la marca", () => {
    const correos = texto.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []
    expect(correos.filter((c) => !c.endsWith("@eder3232.com"))).toEqual([])
  })

  it("no lleva RUC, DNI ni números de cuenta (secuencias de 8 o más dígitos fuera del WhatsApp)", () => {
    const sinWhatsapp = texto.replace(MARCA.whatsapp, "")
    expect(sinWhatsapp.match(/\d{8,}/g) ?? []).toEqual([])
  })

  it("no lleva campos de datos privados", () => {
    for (const prohibido of ["ruc", "dni", "cuenta", "cci", "banco", "gmail", "direccion", "password", "token"]) {
      expect(texto.toLowerCase()).not.toContain(`"${prohibido}`)
    }
  })
})

describe("marca.json · forma", () => {
  it("el lema está en todos los idiomas", () => {
    for (const i of MARCA.formato.idiomas) expect(MARCA.lema[i]).toBeTruthy()
    expect(MARCA.formato.idiomas).toContain(MARCA.formato.idiomaPrincipal)
  })

  it("el WhatsApp está en formato internacional (E.164)", () => {
    expect(MARCA.whatsapp).toMatch(/^\+\d{8,15}$/)
  })

  it("la web y las redes van por https y el usuario aparece en su enlace", () => {
    expect(MARCA.web).toMatch(/^https:\/\//)
    for (const r of MARCA.redes) {
      expect(r.url).toMatch(/^https:\/\//)
      expect(r.url.toLowerCase()).toContain(r.usuario.replace(/^@/, "").toLowerCase())
      expect(["activa", "reservada"]).toContain(r.estado)
    }
  })

  it("cada red aparece una sola vez", () => {
    const nombres = MARCA.redes.map((r) => r.red)
    expect(new Set(nombres).size).toBe(nombres.length)
  })

  it("la zona horaria y las monedas son válidas", () => {
    expect(() => new Intl.DateTimeFormat("es", { timeZone: MARCA.formato.zonaHoraria })).not.toThrow()
    for (const m of MARCA.formato.monedas) expect(() => new Intl.NumberFormat("es", { style: "currency", currency: m })).not.toThrow()
    expect(MARCA.formato.monedas).toContain(MARCA.formato.monedaPrincipal)
  })
})

describe("funciones", () => {
  it("lema y nombreConLema, con el idioma principal si el idioma no existe", () => {
    expect(lema("en")).toBe("Technology for a better world")
    expect(lema("fr")).toBe("Tecnología para un mundo mejor")
    expect(nombreConLema("es")).toBe("eder3232 — Tecnología para un mundo mejor")
  })

  it("la frase va en español mientras no haya traducción", () => {
    expect(frase("en")).toEqual({ texto: "Mi don. Mi maldición. La programación.", idioma: "es" })
  })

  it("redes: las principales por defecto; todas con la opción", () => {
    expect(redes().every((r) => r.principal)).toBe(true)
    expect(redes({ todas: true })).toHaveLength(MARCA.redes.length)
    expect(red("x")?.usuario).toBe("@eder_3232")
  })

  it("whatsappLink y mailto", () => {
    expect(whatsappLink()).toBe("https://wa.me/51973617833")
    expect(whatsappLink("Hola, Eder")).toBe("https://wa.me/51973617833?text=Hola%2C%20Eder")
    expect(mailto()).toBe("mailto:contacto@eder3232.com")
    expect(mailto({ asunto: "Un proyecto" })).toBe("mailto:contacto@eder3232.com?subject=Un%20proyecto")
  })

  it("copyright", () => {
    expect(copyright({ hasta: 2026 })).toBe("© 2026 eder3232")
    expect(copyright({ desde: 2024, hasta: 2026 })).toBe("© 2024–2026 eder3232")
  })

  it("jsonLd: la marca con las redes que se muestran", () => {
    const ld = jsonLd("es")
    expect(ld.name).toBe("eder3232")
    expect(ld.sameAs).toEqual(redes().map((r) => r.url))
    expect(ld.sameAs).not.toContain("https://x.com/eder_3232")
  })
})
