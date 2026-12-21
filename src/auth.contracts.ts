import { z } from "zod";
import { UserRoleSchema } from "./enums.js";

export const StaffLoginInputSchema = z.object({
  email: z.email({ error: "Valid email address is required" }).trim().toLowerCase(),
  password: z.string().min(6, { error: "Password must be at least 6 characters" }),
});
export type StaffLoginInput = z.infer<typeof StaffLoginInputSchema>;

export const SupabaseCustomerLoginInputSchema = z.object({
  accessToken: z.string().min(1, { error: "Supabase access token is required" }),
  name: z.string().trim().min(1).max(100).optional(),
});
export type SupabaseCustomerLoginInput = z.infer<typeof SupabaseCustomerLoginInputSchema>;

export const AuthUserSchema = z.object({
  id: z.string(),
  role: UserRoleSchema,
  name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  storeId: z.string().optional(),
});
export type AuthUser = z.infer<typeof AuthUserSchema>;

export const AuthResponseSchema = z.object({
  accessToken: z.string(),
  user: AuthUserSchema,
});
export type AuthResponse = z.infer<typeof AuthResponseSchema>;
