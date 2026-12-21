/**
 * Integer paise arithmetic helpers (INR).
 * All monetary amounts are non-negative integers in paise (1 INR = 100 paise).
 * Tax uses line-by-line half-up integer rounding; CGST/SGST assigns any odd
 * 1-paisa remainder deterministically to cgstPaise.
 */

export interface TaxSplit {
  readonly cgstPaise: number;
  readonly sgstPaise: number;
}

export interface LineTaxInput {
  readonly unitPricePaise: number;
  readonly quantity: number;
  readonly gstPercent: number;
  readonly isTaxInclusive: boolean;
  readonly excluded?: boolean;
}

export interface LineTaxBreakdown {
  readonly taxablePaise: number;
  readonly gstPaise: number;
  readonly cgstPaise: number;
  readonly sgstPaise: number;
  readonly lineTotalPaise: number;
}

export interface OrderTotals {
  readonly subtotalTaxablePaise: number;
  readonly totalGstPaise: number;
  readonly totalCgstPaise: number;
  readonly totalSgstPaise: number;
  readonly grandTotalPaise: number;
}

/** Exact half-up integer division for non-negative integer numerator & positive denominator. */
export function divRoundHalfUp(numerator: number, denominator: number): number {
  if (!Number.isInteger(numerator) || numerator < 0) {
    throw new RangeError("numerator must be a non-negative integer");
  }
  if (!Number.isInteger(denominator) || denominator <= 0) {
    throw new RangeError("denominator must be a positive integer");
  }
  return Math.floor((numerator * 2 + denominator) / (denominator * 2));
}

/** Deterministically split total GST paise into CGST and SGST (odd 1 paisa -> CGST). */
export function splitCgstSgst(gstPaise: number): TaxSplit {
  if (!Number.isInteger(gstPaise) || gstPaise < 0) {
    throw new RangeError("gstPaise must be a non-negative integer");
  }
  const sgstPaise = Math.floor(gstPaise / 2);
  const cgstPaise = gstPaise - sgstPaise;
  return { cgstPaise, sgstPaise };
}

/**
 * Compute GST breakdown for a single line item.
 * Rejected/removed lines (`excluded: true`) return 0 across all fields.
 * Supports fractional GST rates up to 2 decimal places (basis points).
 */
export function calculateLineTax(input: LineTaxInput): LineTaxBreakdown {
  if (input.excluded) {
    return {
      taxablePaise: 0,
      gstPaise: 0,
      cgstPaise: 0,
      sgstPaise: 0,
      lineTotalPaise: 0,
    };
  }
  if (!Number.isInteger(input.unitPricePaise) || input.unitPricePaise < 0) {
    throw new RangeError("unitPricePaise must be a non-negative integer");
  }
  if (!Number.isInteger(input.quantity) || input.quantity < 0) {
    throw new RangeError("quantity must be a non-negative integer");
  }
  if (!Number.isFinite(input.gstPercent) || input.gstPercent < 0 || input.gstPercent > 100) {
    throw new RangeError("gstPercent must be between 0 and 100");
  }

  const grossPaise = input.unitPricePaise * input.quantity;
  const gstBps = Math.round(input.gstPercent * 100); // e.g., 18% -> 1800

  let taxablePaise: number;
  let gstPaise: number;
  let lineTotalPaise: number;

  if (gstBps === 0 || grossPaise === 0) {
    taxablePaise = grossPaise;
    gstPaise = 0;
    lineTotalPaise = grossPaise;
  } else if (input.isTaxInclusive) {
    taxablePaise = divRoundHalfUp(grossPaise * 10_000, 10_000 + gstBps);
    gstPaise = grossPaise - taxablePaise;
    lineTotalPaise = grossPaise;
  } else {
    taxablePaise = grossPaise;
    gstPaise = divRoundHalfUp(taxablePaise * gstBps, 10_000);
    lineTotalPaise = taxablePaise + gstPaise;
  }

  const { cgstPaise, sgstPaise } = splitCgstSgst(gstPaise);
  return {
    taxablePaise,
    gstPaise,
    cgstPaise,
    sgstPaise,
    lineTotalPaise,
  };
}

/** Sum line-level tax breakdowns into authoritative order totals. */
export function calculateOrderTotals(lines: readonly LineTaxInput[]): OrderTotals {
  let subtotalTaxablePaise = 0;
  let totalGstPaise = 0;
  let totalCgstPaise = 0;
  let totalSgstPaise = 0;
  let grandTotalPaise = 0;

  for (const line of lines) {
    const b = calculateLineTax(line);
    subtotalTaxablePaise += b.taxablePaise;
    totalGstPaise += b.gstPaise;
    totalCgstPaise += b.cgstPaise;
    totalSgstPaise += b.sgstPaise;
    grandTotalPaise += b.lineTotalPaise;
  }

  return {
    subtotalTaxablePaise,
    totalGstPaise,
    totalCgstPaise,
    totalSgstPaise,
    grandTotalPaise,
  };
}

/** Format integer paise as INR display string (e.g., 12350 -> "₹123.50"). */
export function formatINR(paise: number): string {
  if (!Number.isInteger(paise)) {
    throw new RangeError("paise must be an integer");
  }
  const sign = paise < 0 ? "-" : "";
  const abs = Math.abs(paise);
  const rupees = Math.floor(abs / 100);
  const rem = String(abs % 100).padStart(2, "0");
  return `${sign}₹${rupees}.${rem}`;
}
