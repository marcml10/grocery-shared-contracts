---
name: contract-authoring
description: Zod schema conventions, integer minor-unit pricing, strict enums, and ESM export rules for grocery-shared-contracts. Do not trigger for backend routes or UI components.
---

# Contract Authoring (MERN Grocery Takeaway)
- Use **Zod** as the single source of truth for runtime validation and inferred TypeScript types.
- Always represent money/prices/refunds as **integer minor units** (e.g., `priceMinor`, `amountMinor`)—never floating-point decimals.
- Keep lifecycle enums strict and explicit (`UserRole`, `OrderStatus`, `OrderItemStatus`, `RefundReason`).
- Follow ESM `.js` extensions on relative imports and re-export public symbols from `src/index.ts`.
- Prefer **Expand-and-Contract**: add new optional fields alongside old ones before removing deprecated fields.
