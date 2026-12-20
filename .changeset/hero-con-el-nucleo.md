---
"@eder3232/arc-contract": minor
---

El hero dice lo que dice el núcleo, y la cita entra al contrato.

- `HeroProps` queda en `{ marca, obra }`. Salen `kicker`, `line`, `punch`, `sub`, `primary`, `secondary` y `hint` (la voz vieja del arco y el llamado a WhatsApp); el enlace a la obra pasa de `secondary` a `obra`.
- `HeroMarca` ya no tiene `descriptor` (retirado de la marca el 2026-12-19).
- Nuevo `Cita` en `ArcUISitio` (`CitaProps`: `ja`, `autor` opcional, la frase como `children`).

Migración: en el hero, pasar solo `marca` (sin `descriptor`) y `obra` (lo que antes era `secondary`); cada arco agrega su `Cita`.
