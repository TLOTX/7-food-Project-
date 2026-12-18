import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import { AppError } from './shared/appErrors'
import { errorHandler } from './shared/errorHandler'
import { authRoutes } from './routes/auth.routes'
import { productRoutes } from './catalogue/product.routes'
import { categoryRoutes } from './catalogue/category.routes'
import { orderRoutes } from './order/order.routes'
import { cartRoutes } from './cart/cart.routes'

export const app = express()
app.use(cors())
app.use(express.json())

app.get('api/health', ( _req, res) => {
    const databaseConnected = mongoose.connection.readyState === 1;
    res.json({
        success: true,
        message: 'Server is running', databaseConnected
    });
});

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/cart', cartRoutes)

app.use((_req, _res, next)=> {
    next(new AppError('Route not found', 400))
})

app.use(errorHandler)