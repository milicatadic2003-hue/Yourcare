import type { Response } from 'express';
import { Basket } from '../models/Basket.js';
import { Product } from '../models/Product.js';
import { Types } from 'mongoose';
import type { AuthRequest } from '../middleware/authMiddleware.js';

export const addItemToBasket = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { productId, quantity, discount } = req.body;
        const buyerId = req.user?.id;

        if (!buyerId) {
            res.status(401).json({ message: "Niste autorizovani" });
            return;
        }

        let basket = await Basket.findOne({ buyerId });
        
        if (!basket) {
            basket = new Basket({ buyerId, items: [] });
        }

        const product = await Product.findById(productId);
        if (!product) {
            res.status(404).json({ message: "Proizvod nije pronađen" });
            return;
        }

        const basePrice = product.price ?? 0;
        const finalPrice = discount ? basePrice * (1 - discount / 100) : basePrice;

        const items = basket.items ?? []; 
        const itemIndex = items.findIndex(item => item.productId.toString() === productId);

        if (itemIndex > -1) {
            const existingItem = items[itemIndex];
            if (existingItem) {
                existingItem.quantity += quantity;
                existingItem.priceAtPurchase = finalPrice;
            }
        } else {
            items.push({ 
                productId: new Types.ObjectId(productId), 
                quantity, 
                priceAtPurchase: finalPrice 
            } as any);
        }

        basket.items = items;
        await basket.save();
        
        const updatedBasket = await basket.populate('items.productId');
        res.status(200).json(updatedBasket);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};

export const updateItemQuantity = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { productId, quantity } = req.body;
        const buyerId = req.user?.id;

        if (!buyerId) {
            res.status(401).json({ message: "Niste autorizovani" });
            return;
        }
        
        const basket = await Basket.findOne({ buyerId });
        if (!basket || !basket.items) {
            res.status(404).json({ message: "Korpa nije pronađena" });
            return;
        }

        const itemIndex = basket.items.findIndex(item => item.productId.toString() === productId);
        
        if (itemIndex > -1) {
            const item = basket.items[itemIndex];
            if (item) {
                item.quantity += quantity;
                if (item.quantity <= 0) {
                    basket.items.splice(itemIndex, 1);
                }
            }
            await basket.save();
            res.status(200).json(await basket.populate('items.productId'));
        } else {
            res.status(404).json({ message: "Proizvod nije u korpi" });
        }
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};

export const removeItemFromBasket = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { productId } = req.params;
        const buyerId = req.user?.id;

        if (!buyerId) {
            res.status(401).json({ message: "Niste autorizovani" });
            return;
        }
        
        const basket = await Basket.findOne({ buyerId });
        if (basket && basket.items) {
            basket.items = basket.items.filter(item => item.productId.toString() !== productId) as any;
            await basket.save();
            res.status(200).json(await basket.populate('items.productId'));
        } else {
            res.status(404).json({ message: "Korpa nije pronađena" });
        }
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
};

export const getBasket = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const buyerId = req.user?.id;

        if (!buyerId) {
            res.status(401).json({ message: "Niste autorizovani" });
            return;
        }

        const basket = await Basket.findOne({ buyerId }).populate('items.productId');
        
        if (!basket) {
            res.status(200).json({ buyerId, items: [] });
            return;
        }
        res.json(basket);
    } catch (error) {
        res.status(500).json({ message: "Greška na serveru" });
    }
};