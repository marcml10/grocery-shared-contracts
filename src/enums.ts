import { z } from "zod";

export const UserRoleSchema = z.enum(["customer", "packer", "admin"]);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const OrderStatusSchema = z.enum([
  "PLACED",
  "CONFIRMED",
  "PACKING",
  "AWAITING_SUBSTITUTION_APPROVAL",
  "READY",
  "PICKED_UP",
  "CANCELLED",
]);
export type OrderStatus = z.infer<typeof OrderStatusSchema>;

export const OrderItemStatusSchema = z.enum([
  "PENDING",
  "PACKED",
  "SUBSTITUTION_PROPOSED",
  "SUBSTITUTED",
  "REJECTED",
]);
export type OrderItemStatus = z.infer<typeof OrderItemStatusSchema>;

export const PaymentMethodSchema = z.enum(["CASH", "UPI", "CARD"]);
export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;

export const PaymentStatusSchema = z.enum([
  "PENDING",
  "PAID",
  "FAILED",
  "REFUNDED",
]);
export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;

export const SubstitutionStatusSchema = z.enum([
  "PENDING",
  "APPROVED",
  "REJECTED",
]);
export type SubstitutionStatus = z.infer<typeof SubstitutionStatusSchema>;

export const UnitTypeSchema = z.enum(["PCS", "KG", "G", "L", "ML", "PACK"]);
export type UnitType = z.infer<typeof UnitTypeSchema>;

export const ALLOWED_ORDER_TRANSITIONS: Record<
  OrderStatus,
  readonly OrderStatus[]
> = {
  PLACED: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PACKING", "CANCELLED"],
  PACKING: ["AWAITING_SUBSTITUTION_APPROVAL", "READY"],
  AWAITING_SUBSTITUTION_APPROVAL: ["PACKING", "CANCELLED"],
  READY: ["PICKED_UP", "CANCELLED"],
  PICKED_UP: [],
  CANCELLED: [],
};
