import { z } from "zod";
import { PaymentMethodSchema, PaymentStatusSchema } from "./enums.js";
import { OrderItemSchema, OrderTotalsSchema } from "./orders.contracts.js";

export const RecordOfflinePaymentInputSchema = z.object({
  method: z.enum(["CASH", "UPI", "CARD"]),
  reference: z.string().trim().max(120).optional(),
  markPickedUp: z.boolean().default(false),
});
export type RecordOfflinePaymentInput = z.infer<
  typeof RecordOfflinePaymentInputSchema
>;

export const ReceiptDtoSchema = z.object({
  invoiceNumber: z.string(),
  orderId: z.string(),
  orderNumber: z.string(),
  issuedAt: z.string(),
  paidAt: z.string().optional(),
  paymentStatus: PaymentStatusSchema,
  paymentMethod: PaymentMethodSchema.optional(),
  items: z.array(OrderItemSchema),
  totals: OrderTotalsSchema,
});
export type ReceiptDto = z.infer<typeof ReceiptDtoSchema>;
