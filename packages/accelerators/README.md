# Accelerators  ·  `@rights/accelerators`

Startup accelerators directory for the `/accelerators` page: a funding news
section plus a searchable investment/equity table.

Part of the [Rights Institute](../../README.md) monorepo.

## Usage

```json
"@rights/accelerators": "workspace:*"
```

```tsx
import { AcceleratorsPage } from '@rights/accelerators';
import type { Accelerator, FundingNewsPost } from '@rights/accelerators/types';
```

## Contents

| File | What it holds |
|---|---|
| `AcceleratorsPage.tsx` | Page: funding news, then accelerator directory |
| `FundingNews.tsx` | Blog-style news list (grants, resources, funding) |
| `AcceleratorTable.tsx` | Investment / equity / URL table |
| `accelerators.ts` | Normalized accelerator rows from the TSV source |
| `types.ts` | `Accelerator`, `FundingNewsPost` |
| `index.ts` | Barrel: `AcceleratorsPage` |
