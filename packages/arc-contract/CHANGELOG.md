# @eder3232/arc-contract

## 0.2.0

### Minor Changes

- fa9c8e6: El hero dice lo que dice el núcleo, y la cita entra al contrato.
  
  - `HeroProps` queda en `{ marca, obra }`. Salen `kicker`, `line`, `punch`, `sub`, `primary`, `secondary` y `hint` (la voz vieja del arco y el llamado a WhatsApp); el enlace a la obra pasa de `secondary` a `obra`.
  - `HeroMarca` ya no tiene `descriptor` (retirado de la marca el 2026-12-19).
  - Nuevo `Cita` en `ArcUISitio` (`CitaProps`: `ja`, `autor` opcional, la frase como `children`).
  
  Migración: en el hero, pasar solo `marca` (sin `descriptor`) y `obra` (lo que antes era `secondary`); cada arco agrega su `Cita`.

## 0.1.1

### Patch Changes

- ef074e7: El contrato se muda de hitagi-ui a eder-core, junto al núcleo de la marca. Los tipos no cambian; solo el repositorio que figura en el paquete.

## 0.1.0

### Minor Changes

- e37980e: Primera versión: el contrato de los arcos, el kit de componentes de Hitagi (extraído de eder3232-personal-webpage) con su tema, la Hitagi animada en HTML y CSS, y las imágenes finales de la marca.
