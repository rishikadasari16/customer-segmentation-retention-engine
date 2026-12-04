import { z } from "zod";

export const customerSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  segment: z.string(),
  spend: z.number(),
  frequency: z.number(),
  recency: z.number(),
  lastPurchase: z.string(),
  risk: z.enum(["Low", "Medium", "High"]),
  rfm: z.string(),
});
export type Customer = z.infer<typeof customerSchema>;
export const segmentSchema = z.object({
  name: z.string(),
  count: z.number(),
  share: z.number(),
  revenue: z.number(),
  color: z.string(),
  description: z.string(),
});
export type Segment = z.infer<typeof segmentSchema>;
export const retentionSchema = z.object({
  month: z.string(),
  customers: z.number(),
  values: z.array(z.number()),
});
export type Cohort = z.infer<typeof retentionSchema>;
