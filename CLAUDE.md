# eder-core

Monorepo del núcleo de la marca eder3232:

```
packages/core/           @eder3232/core           la marca: nombre, lema, contactos y redes públicos (MIT)
packages/arc-contract/   @eder3232/arc-contract   contrato de props de todos los arcos (solo tipos, MIT)
```

`arc-contract` vino de hitagi-ui el 2026-12-20 (allá estaba en `packages/contract`; su historia anterior está en ese repo).

- `packages/core/src/marca.json` es la fuente única. Solo lo público: las pruebas de conformidad (`pnpm test`) deben pasar antes de cada publicación, porque npm no borra lo publicado.
- Cambiar un dato: editar `marca.json`, agregar un changeset (`pnpm changeset`) y publicar. La web (eder3232.com) lo toma al actualizar la dependencia.
- Comandos: `pnpm build`, `pnpm test`, `pnpm typecheck`, `pnpm lint` (publint + attw).

## Contrato (`packages/arc-contract`)

- Todo arco (hitagi-ui, karen-ui, los de la web) cumple `ArcUICompleto` con `satisfies`: no compila si falta un
  componente o una prop. Cambiar el contrato afecta a **todos** los arcos: un cambio que rompe es una versión mayor
  (en 0.x, menor) con su migración en el changeset.
- Solo tipos: el `.js` queda vacío. `pnpm test` del paquete es `tsc`.
