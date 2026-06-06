# FoodBusinessOS Shared UI

Enterprise design system wrappers for FoodBusinessOS.

## Rules

- Business modules must import UI only from `shared/ui`.
- PrimeNG is an internal implementation detail of this library.
- No business module may import PrimeNG directly.
- All dialogs must use `fb-dialog` or a wrapper built on `fb-dialog`.
- All future pages must use `fb-page` and `fb-page-header`.

## Public API

Use the library barrel instead of PrimeNG package imports.

```ts
import { FbButtonComponent, FbDialogComponent } from '@foodbusinessos/shared/ui';
```

## Storybook

Components are organized one folder per component and are ready for colocated `*.stories.ts` files.

