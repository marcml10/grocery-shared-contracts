import { describe, expect, it } from "vitest";
import {
  calculateLineTax,
  calculateOrderTotals,
  CreateOrderInputSchema,
  formatINR,
  splitCgstSgst,
  SupabaseCustomerLoginInputSchema,
} from "../src/index.js";

describe("money helpers", () => {
  it("splits odd gst paise deterministically with remainder to cgst", () => {
    expect(splitCgstSgst(0)).toEqual({ cgstPaise: 0, sgstPaise: 0 });
    expect(splitCgstSgst(101)).toEqual({ cgstPaise: 51, sgstPaise: 50 });
  });

  it("calculates tax-exclusive GST with half-up rounding", () => {
    const res = calculateLineTax({
      unitPricePaise: 105,
      quantity: 1,
      gstPercent: 5,
      isTaxInclusive: false,
    });
    // 105 * 500 / 10000 = 5.25 -> 5 paise -> cgst 3, sgst 2
    expect(res).toEqual({
      taxablePaise: 105,
      gstPaise: 5,
      cgstPaise: 3,
      sgstPaise: 2,
      lineTotalPaise: 110,
    });
  });

  it("calculates tax-inclusive GST preserving gross total", () => {
    const res = calculateLineTax({
      unitPricePaise: 10_000,
      quantity: 1,
      gstPercent: 18,
      isTaxInclusive: true,
    });
    expect(res.lineTotalPaise).toBe(10_000);
    expect(res.taxablePaise + res.gstPaise).toBe(10_000);
    expect(res.cgstPaise + res.sgstPaise).toBe(res.gstPaise);
  });

  it("excludes rejected substitution items at 0 paise", () => {
    const totals = calculateOrderTotals([
      { unitPricePaise: 5000, quantity: 2, gstPercent: 5, isTaxInclusive: true },
      {
        unitPricePaise: 3000,
        quantity: 1,
        gstPercent: 18,
        isTaxInclusive: false,
        excluded: true,
      },
    ]);
    expect(totals.grandTotalPaise).toBe(10_000);
    expect(totals.totalCgstPaise + totals.totalSgstPaise).toBe(totals.totalGstPaise);
  });

  it("formats INR paise strings", () => {
    expect(formatINR(0)).toBe("₹0.00");
    expect(formatINR(12350)).toBe("₹123.50");
  });
});

describe("auth & order Zod 4 schemas", () => {
  it("validates Supabase customer login payload and trims optional name", () => {
    expect(
      SupabaseCustomerLoginInputSchema.parse({
        accessToken: "sb-jwt",
        name: "  Asha  ",
      }),
    ).toEqual({ accessToken: "sb-jwt", name: "Asha" });
    expect(
      SupabaseCustomerLoginInputSchema.safeParse({ accessToken: "" }).success,
    ).toBe(false);
    expect(
      SupabaseCustomerLoginInputSchema.safeParse({
        accessToken: "sb-jwt",
        name: "   ",
      }).success,
    ).toBe(false);
  });

  it("accepts an order without scheduling data", () => {
    const parsed = CreateOrderInputSchema.safeParse({
      items: [{ productId: "507f1f77bcf86cd799439011", quantity: 1 }],
    });
    expect(parsed.success).toBe(true);
  });
});
