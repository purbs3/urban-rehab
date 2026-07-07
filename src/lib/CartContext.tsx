"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

// कार्ट आइटम का टाइप
export type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
};

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    isCartOpen: boolean;
    setIsCartOpen: (isOpen: boolean) => void;
    cartTotal: number;
    cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // पेज लोड होने पर Local Storage से कार्ट डेटा निकालें
    useEffect(() => {
        const savedCart = localStorage.getItem("urban_cart");
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    // जब भी कार्ट अपडेट हो, उसे Local Storage में सेव करें
    useEffect(() => {
        localStorage.setItem("urban_cart", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product: CartItem) => {
        setCartItems((prev) => {
            const existingItem = prev.find((item) => item.id === product.id);
            if (existingItem) {
                // अगर आइटम पहले से है, तो बस क्वांटिटी बढ़ा दें
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            // अगर नया आइटम है, तो कार्ट में जोड़ दें
            return [...prev, { ...product, quantity: 1 }];
        });
        // आइटम ऐड होते ही कार्ट साइडबार खोल दें
        setIsCartOpen(true);
    };

    const removeFromCart = (id: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const updateQuantity = (id: string, quantity: number) => {
        if (quantity < 1) return;
        setCartItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, quantity } : item))
        );
    };

    const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal, cartCount }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
};