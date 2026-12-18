import { z } from 'zod';

export const checkoutSchema = z.object({
  deliveryAdress: z.string().trim().min(5, 'Enter a delivery address')
})