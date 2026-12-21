import { z } from "zod";
import { ObjectIdSchema } from "./api.contracts.js";
import { UnitTypeSchema } from "./enums.js";

export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string().optional(),
  isActive: z.boolean(),
  sortOrder: z.number().int(),
  storeId: z.string().optional(),
});
export type CategoryDto = z.infer<typeof CategorySchema>;

export const CreateCategoryInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
      error: "Slug must be lowercase kebab-case",
    }),
  description: z.string().trim().max(300).optional(),
  sortOrder: z.number().int().min(0).default(0),
});
export type CreateCategoryInput = z.infer<typeof CreateCategoryInputSchema>;

export const UpdateCategoryInputSchema = CreateCategoryInputSchema.partial().extend({
  isActive: z.boolean().optional(),
});
export type UpdateCategoryInput = z.infer<typeof UpdateCategoryInputSchema>;

export const ProductSchema = z.object({
  id: z.string(),
  sku: z.string(),
  name: z.string(),
  categoryId: z.string(),
  unit: UnitTypeSchema,
  pricePaise: z.number().int().min(0),
  gstPercent: z.number().min(0).max(100),
  isTaxInclusive: z.boolean(),
  stockQty: z.number().int().min(0),
  isActive: z.boolean(),
  imageUrl: z.string().optional(),
  storeId: z.string().optional(),
});
export type ProductDto = z.infer<typeof ProductSchema>;

export const CreateProductInputSchema = z.object({
  sku: z.string().trim().min(1).max(64),
  name: z.string().trim().min(1).max(140),
  categoryId: ObjectIdSchema,
  unit: UnitTypeSchema,
  pricePaise: z.number().int().min(0, { error: "pricePaise must be a non-negative integer" }),
  gstPercent: z.number().min(0).max(100).default(0),
  isTaxInclusive: z.boolean().default(true),
  stockQty: z.number().int().min(0).default(0),
  imageUrl: z.url({ error: "imageUrl must be a valid URL" }).optional(),
});
export type CreateProductInput = z.infer<typeof CreateProductInputSchema>;

export const UpdateProductInputSchema = CreateProductInputSchema.partial().extend({
  isActive: z.boolean().optional(),
});
export type UpdateProductInput = z.infer<typeof UpdateProductInputSchema>;

export const ProductQuerySchema = z.object({
  categoryId: ObjectIdSchema.optional(),
  search: z.string().trim().max(100).optional(),
  includeInactive: z.enum(["true", "false"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(24),
});
export type ProductQuery = z.infer<typeof ProductQuerySchema>;
