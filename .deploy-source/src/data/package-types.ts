/**
 * Package types, shared by the price book and the family ladders.
 *
 * Kept in their own module so the family ladders can import them without a
 * circular dependency back into the price book.
 */

export type BillingPeriod = 'one-time' | 'monthly' | 'quarterly' | 'yearly';

export interface Tier {
  key: string;
  name: string;
  /** Base price in USD. */
  usd: number;
  period: BillingPeriod;
  /** Who this tier is built for. */
  suited: string;
  /** Deliverable bullets. Rendered as the package feature list. */
  features: string[];
  /** Delivery window. */
  eta: string;
  /** Most-visible badge label. */
  badge?: string;
  /** Pages / units allowed. */
  units?: string;
}

export interface Package {
  id: string;
  serviceSlug: string;
  name: string;
  usd: number;
  period: BillingPeriod;
  suited: string;
  features: string[];
  eta: string;
  badge?: string;
  units?: string;
  /** SKU used in Product schema and the checkout flow. */
  sku: string;
}
