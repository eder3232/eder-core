# eder-core

Monorepo del núcleo de la marca eder3232 (`packages/core` → `@eder3232/core`). Por ahora un paquete; `@eder3232/arc-contract` se muda aquí desde hitagi-ui más adelante (pendientes de la marca, §2).

- `packages/core/src/marca.json` es la fuente única. Solo lo público: las pruebas de conformidad (`pnpm test`) deben pasar antes de cada publicación, porque npm no borra lo publicado.
- Cambiar un dato: editar `marca.json`, agregar un changeset (`pnpm changeset`) y publicar. La web (eder3232.com) lo toma al actualizar la dependencia.
- Comandos: `pnpm build`, `pnpm test`, `pnpm typecheck`, `pnpm lint` (publint + attw).
