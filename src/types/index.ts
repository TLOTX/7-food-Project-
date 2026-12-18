export const ROLES = ['admin', 'seller', 'buyer'] as const
export type Role = (typeof ROLES)[number]

export const ORDER_STATUSES = ['confirmed', 'acccepted', 'preparing', 'out-of-delivery', 'cancelled'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const PAYMENT_METHODS = ['cash', 'card', 'paypal'] as const
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]

export const PAYMENT_STATUSES = ['pending', 'completed', 'failed', 'refunded'] as const
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]

export interface AuthUser {
  id: string
  role: Role
  email: string
}

export interface PaginationOptions{
  page: number;
  limit: number;
  sort?: Record<string, 1| -1>
}

export interface PaginationResult<T>{
  items: T[]
  page: number
  limit: number
  total: number
  totalPage: number
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser
      id?: string
    }
  }
}