import { z } from 'zod';

export const quoteSchema = z.object({
  serviceType: z.enum(['point_to_point', 'hourly', 'airport']),
  pickup: z.string().min(3),
  dropoff: z.string().optional(),
  date: z.string(), // ISO date
  time: z.string(), // HH:mm
  passengers: z.number().min(1).max(50),
  luggage: z.number().min(0).max(50).optional(),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
