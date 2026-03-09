import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import agent from '../api/agent';
import { Basket } from '../model/basket'; // Proveri da li je putanja ispravna

interface BasketContextValue {
    basket: Basket | null;
    setBasket: (basket: Basket | null) => void;
    itemCount: number;
    fetchBasket: () => Promise<void>;
    addItem: (productId: string, quantity?: number) => Promise<void>;
    removeItem: (productId: string) => Promise<void>;
}

const BasketContext = createContext<BasketContextValue | undefined>(undefined);

export const useBasket = () => {
    const context = useContext(BasketContext);
    if (!context) throw new Error('useBasket must be used within a BasketProvider');
    return context;
};

export const BasketProvider = ({ children }: { children: ReactNode }) => {
    const [basket, setBasket] = useState<Basket | null>(null);

const fetchBasket = useCallback(async () => {
    const token = localStorage.getItem('jwt');
    
    if (!token) return;

    try {
        const data = await agent.BasketActions.get();
        setBasket(data);
    } catch (error: any) {
        if (error.response?.status === 401) {
            setBasket(null);
        }
        console.log("Informacija: Korpa nije učitana (Sesija verovatno istekla).");
    }
}, []);

    useEffect(() => {
        fetchBasket();
    }, [fetchBasket]);

    const addItem = async (productId: string, quantity = 1) => {
        try {
            const updatedBasket = await agent.BasketActions.addItem(productId, quantity);
            setBasket(updatedBasket);
        } catch (error) {
            console.error("Greška pri dodavanju u korpu:", error);
            throw error;
        }
    };

    const removeItem = async (productId: string) => {
        try {
            const updatedBasket = await agent.BasketActions.removeItem(productId);
            setBasket(updatedBasket);
        } catch (error) {
            console.error("Greška pri uklanjanju iz korpe:", error);
        }
    };

    const itemCount = basket?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

    return (
        <BasketContext.Provider value={{ 
            basket, 
            setBasket, 
            itemCount, 
            fetchBasket, 
            addItem, 
            removeItem 
        }}>
            {children}
        </BasketContext.Provider>
    );
};