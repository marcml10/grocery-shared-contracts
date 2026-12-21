import { z } from "zod";

export const ApiErrorBodySchema = z.object({
  success: z.literal(false),
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.unknown().optional(),
    requestId: z.string().optional(),
  }),
});
export type ApiErrorBody = z.infer<typeof ApiErrorBodySchema>;

export const PaginationMetaSchema = z.object({
  page: z.number().int().min(1),
  limit: z.number().int().min(1).max(100),
  total: z.number().int().min(0),
  totalPages: z.number().int().min(0),
});
export type PaginationMeta = z.infer<typeof PaginationMetaSchema>;

export interface ApiSuccessBody<T> {
  readonly success: true;
  readonly data: T;
  readonly meta?: PaginationMeta;
}

export const ObjectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, { error: "Invalid identifier format" });
