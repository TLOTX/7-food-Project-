import { InferSchemaType, Schema, model } from 'mongoose';

const orderItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const orderSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    items: { type: [orderItemSchema], required: true, default: [] },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['pending_payment', 'paid', 'delivered', 'cancelled', 'expired'],
      default: 'pending',
      required: true,
    },
  },
  { timestamps: true },
);

export type IOrder = InferSchemaType<typeof orderSchema>;
export const Order = model<IOrder>('Order', orderSchema);
