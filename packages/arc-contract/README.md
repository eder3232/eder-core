# @eder3232/arc-contract

Contrato de componentes de los arcos de eder3232: toda serie de componentes de un arco (por ejemplo
`@eder3232/hitagi-ui`) exporta estos componentes con estas props. Así, cambiar de arco en una app nunca la rompe.
Cada arco decide su aspecto; el contrato solo fija qué existe y qué recibe.

```ts
import type { ArcUICompleto } from '@eder3232/arc-contract';

export const miArcoUI = { /* ... */ } satisfies ArcUICompleto;
```

Solo tipos. `@types/react` y `date-fns` (por `Locale`) son peers opcionales.
