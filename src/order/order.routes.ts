import { Router } from 'express';
import { authenticate, authorize } from '../auth/auth.middleware';
import { validate } from '../shared/validate';
import { CartRepository } from '../repositories/cart.repository';
import { ProductRepository } from '../repositories/product.repository';
import { OrderController } from './order.controller';
import { OrderRepository } from '../repositories/order.repository';
import { checkoutSchema } from './order.schema';
import { OrderService } from './order.service';

// This feature plugs itself together. It needs the cart and the product repositories.
const orderService = new OrderService(new OrderRepository(), new CartRepository(), new ProductRepository());
const orderController = new OrderController(orderService);

export const orderRoutes = Router();

orderRoutes.use(authenticate); // every order route needs a logged-in user

orderRoutes.post('/checkout', authorize('admin'), validate(checkoutSchema), orderController.checkout);
orderRoutes.get('/', orderController.list);
orderRoutes.get('/:id', orderController.getOne);
orderRoutes.patch('/:id/cancel', orderController.cancel);
orderRoutes.patch('/:id/deliver', authorize('admin'), orderController.deliver);