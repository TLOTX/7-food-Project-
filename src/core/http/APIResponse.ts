import type { Response } from "express";
import { Types } from "mongoose";
import type { PaginationResult } from "../../types";

export interface SucessBody<T>{
    success: true;
    message: string;
    data: T;
    meta?: Record<string, unknown>
}

export function serialize(value: unknown): unknown {
  if (value instanceof Types.ObjectId) return value.toHexString();
  if (value instanceof Date || value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(serialize);

  const out: Record = {};
  for (const [key, v] of Object.entries(value)) {
    if (key === '__v') continue;
    if (key === '_id') out.id = serialize(v);
    else out[key] = serialize(v);
  }
  return out;
}

export class ApiResponse {
  static ok(res: Response, data: T, message = 'OK', meta?: Record): Response {
    const body = { success: true, message, data: serialize(data), ...(meta ? { meta } : {}) };
    return res.status(200).json(body);
  }

  static created(res: Response, data: T, message = 'Created'): Response {
    return res.status(201).json({ success: true, message, data: serialize(data) });
  }

  /** Splits a PaginatedResult into `data` (the array) and `meta` (page info). */
  static paginated(res: Response, result: PaginationResult, message = 'OK'): Response {
    const { items, ...meta } = result;
    return ApiResponse.ok(res, items, message, { pagination: meta });
  }

  static noContent(res: Response): Response {
    return res.status(204).send();
  }
}
