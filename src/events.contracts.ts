import type { OrderStatus, PaymentStatus } from "./enums.js";

export const SOCKET_EVENTS = {
  ORDER_CREATED: "order:created",
  ORDER_STATUS_CHANGED: "order:status_changed",
  ORDER_SUBSTITUTION_PROPOSED: "order:substitution_proposed",
  ORDER_SUBSTITUTION_RESOLVED: "order:substitution_resolved",
  ORDER_READY: "order:ready",
  PAYMENT_UPDATED: "payment:updated",
} as const;

export type SocketEventName = (typeof SOCKET_EVENTS)[keyof typeof SOCKET_EVENTS];

export interface OrderCreatedPayload {
  readonly orderId: string;
  readonly orderNumber: string;
  readonly status: OrderStatus;
}

export interface OrderStatusChangedPayload {
  readonly orderId: string;
  readonly orderNumber: string;
  readonly previousStatus: OrderStatus;
  readonly status: OrderStatus;
  readonly updatedAt: string;
}

export interface SubstitutionEventPayload {
  readonly orderId: string;
  readonly itemId: string;
  readonly status: OrderStatus;
}

export interface PaymentUpdatedPayload {
  readonly orderId: string;
  readonly paymentStatus: PaymentStatus;
  readonly invoiceNumber?: string;
}

export interface ServerToClientEvents {
  [SOCKET_EVENTS.ORDER_CREATED]: (payload: OrderCreatedPayload) => void;
  [SOCKET_EVENTS.ORDER_STATUS_CHANGED]: (
    payload: OrderStatusChangedPayload,
  ) => void;
  [SOCKET_EVENTS.ORDER_SUBSTITUTION_PROPOSED]: (
    payload: SubstitutionEventPayload,
  ) => void;
  [SOCKET_EVENTS.ORDER_SUBSTITUTION_RESOLVED]: (
    payload: SubstitutionEventPayload,
  ) => void;
  [SOCKET_EVENTS.ORDER_READY]: (payload: OrderStatusChangedPayload) => void;
  [SOCKET_EVENTS.PAYMENT_UPDATED]: (payload: PaymentUpdatedPayload) => void;
}

export interface ClientToServerEvents {
  "room:join_order": (
    orderId: string,
    ack?: (result: { ok: boolean; error?: string }) => void,
  ) => void;
  "room:leave_order": (orderId: string) => void;
}
