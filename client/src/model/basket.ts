export interface BasketItem {
    productId: {
        _id: string;
        name: string;
        price: number; 
        imageUrl: string;
        brand: string;
    };
    quantity: number;
    priceAtPurchase: number; 
}

export interface Basket {
    _id?: string;
    buyerId: string;
    items: BasketItem[];
}