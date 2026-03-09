import { Schema, model, Document, Types } from 'mongoose';

export interface IBasketItem {
    productId: Types.ObjectId;
    quantity: number;
    priceAtPurchase: number;
}

export interface IBasket extends Document {
    buyerId: string;
    items: IBasketItem[];
}

const basketItemSchema = new Schema<IBasketItem>({
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
    priceAtPurchase: { type: Number, required: true }
});

const basketSchema = new Schema<IBasket>({
    buyerId: { type: String, required: true },
    items: [basketItemSchema]
});

export const Basket = model<IBasket>('Basket', basketSchema);