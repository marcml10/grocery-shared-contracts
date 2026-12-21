import { z } from "zod";
import { ObjectIdSchema } from "./api.contracts.js";
import {
  OrderItemStatusSchema,
  OrderStatusSchema,
  PaymentStatusSchema,
  SubstitutionStatusSchema,
  UnitTypeSchema,
} from "./enums.js";

export const SubstitutionProposalSchema = z.object({
  productId: z.string(),
  sku: z.string(),
  name: z.string(),
  unit: UnitTypeSchema,
  quantity: z.number().int().min(1),
  unitPricePaise: z.number().int().min(0),
  gstPercent: z.number().min(0).max(100),
  isTaxInclusive: z.boolean(),
  note: z.string().optional(),
  status: SubstitutionStatusSchema,
  proposedAt: z.string(),
  decidedAt: z.string().optional(),
});
export type SubstitutionProposalDto = z.infer<typeof SubstitutionProposalSchema>;

export const OrderItemSchema = z.object({
  id: z.string(),
  productId: z.string(),
  sku: z.string(),
  name: z.string(),
  unit: UnitTypeSchema,
  orderedQty: z.number().int().min(1),
  pickedQty: z.number().int().min(0),
  unitPricePaise: z.number().int().min(0),
  gstPercent: z.number().min(0).max(100),
  isTaxInclusive: z.boolean(),
  status: OrderItemStatusSchema,
  taxablePaise: z.number().int().min(0),
  gstPaise: z.number().int().min(0),
  cgstPaise: z.number().int().min(0),
  sgstPaise: z.number().int().min(0),
  lineTotalPaise: z.number().int().min(0),
  substitution: SubstitutionProposalSchema.optional(),
});
export type OrderItemDto = z.infer<typeof OrderItemSchema>;

export const OrderTotalsSchema = z.object({
  subtotalTaxablePaise: z.number().int().min(0),
  totalGstPaise: z.number().int().min(0),
  totalCgstPaise: z.number().int().min(0),
  totalSgstPaise: z.number().int().min(0),
  grandTotalPaise: z.number().int().min(0),
});
export type OrderTotalsDto = z.infer<typeof OrderTotalsSchema>;

export const CreateOrderInputSchema = z
  .object({
    items: z
      .array(
        z.object({
          productId: ObjectIdSchema,
          quantity: z.number().int().min(1).max(100),
        }),
      )
      .min(1, { error: "Order must contain at least one item" }),
    notes: z.string().trim().max(300).optional(),
  });
export type CreateOrderInput = z.infer<typeof CreateOrderInputSchema>;

export const TransitionOrderInputSchema = z.object({
  status: OrderStatusSchema,
  reason: z.string().trim().max(300).optional(),
});
export type TransitionOrderInput = z.infer<typeof TransitionOrderInputSchema>;

export const PickItemInputSchema = z.object({
  pickedQty: z.number().int().min(0).max(100),
});
export type PickItemInput = z.infer<typeof PickItemInputSchema>;

export const SuggestSubstitutionInputSchema = z.object({
  substituteProductId: ObjectIdSchema,
  quantity: z.number().int().min(1).max(100),
  note: z.string().trim().max(250).optional(),
});
export type SuggestSubstitutionInput = z.infer<typeof SuggestSubstitutionInputSchema>;

export const SubstitutionDecisionInputSchema = z.object({
  decision: z.enum(["APPROVE", "REJECT"]),
});
export type SubstitutionDecisionInput = z.infer<typeof SubstitutionDecisionInputSchema>;

export const OrderSchema = z.object({
  id: z.string(),
  orderNumber: z.string(),
  customerId: z.string(),
  storeId: z.string().optional(),
  status: OrderStatusSchema,
  paymentStatus: PaymentStatusSchema,
  notes: z.string().optional(),
  items: z.array(OrderItemSchema),
  totals: OrderTotalsSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type OrderDto = z.infer<typeof OrderSchema>;
