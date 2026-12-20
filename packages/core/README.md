# @eder3232/core

El núcleo de la marca **eder3232**: lo que no cambia cuando una web o una app se viste con otro sistema (Forge, Hitagi, Karen). Solo datos que ya son públicos.

```ts
import { MARCA, lema, redes, whatsappLink, mailto, copyright, jsonLd } from "@eder3232/core"

lema("es") // "Tecnología para un mundo mejor"
redes() // las redes que se muestran (todas: redes({ todas: true }))
whatsappLink("Hola") // https://wa.me/51973617833?text=Hola
mailto({ asunto: "Un proyecto" }) // mailto:contacto@eder3232.com?subject=Un%20proyecto
copyright({ desde: 2024 }) // © 2024–2026 eder3232
```

Para lo que no es JavaScript, el mismo dato en JSON: `@eder3232/core/marca.json` (y en la web, `https://eder3232.com/marca.json`).

## Qué va y qué no

- **Va:** el nombre, el lema (es y en), la frase, el correo y el WhatsApp públicos, la ciudad, los idiomas, la zona horaria, las monedas, quién firma el copyright y las redes (con su estado y si se muestran).
- **No va:** el tono (es de cada sistema), el logo (cada sistema tiene el suyo) y nada privado: nombre legal para documentos, RUC, cuentas, correos personales. Las pruebas (`pnpm test`) fallan si algo de eso se cuela, porque npm no borra lo publicado.
- **La licencia** la decide cada proyecto; el núcleo solo dice quién firma el copyright. Este paquete es MIT.
