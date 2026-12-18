import { Router } from 'express';
import mongoose from 'mongoose';
import type { Container } from '../container';
import { aiRoutes } from './ai.routes';
import { authRoutes } from './auth.routes';
import { cartRoutes } from './cart.routes';
import { catalogRoutes } from './catalog.routes';
import { orderRoutes } from './order.routes';

/**
 * The whole API, one line per feature.
 *   Request flow:  Route -> Middleware -> Controller -> Service -> Repository -> MongoDB
 */
export function buildRouter(c: Container): Router {
  const router = Router();

  // Health check: "are my two databases reachable?" Load balancers and Docker ask this.
  router.get('/health', async (_req, res) => {
    const mongo = mongoose.connection.readyState === 1;
    const redis = await c.redis.ping().then(() => true).catch(() => false);
    res.status(mongo && redis ? 200 : 503).json({ success: mongo && redis, data: { mongo, redis, uptimeSeconds: Math.round(process.uptime()) } });
  });

  router.use(authRoutes(c));
  router.use(catalogRoutes(c));
  router.use(cartRoutes(c));
  router.use(orderRoutes(c));
  router.use(aiRoutes(c));
  return router;
}