"use client";

import { useCart } from "@/lib/CartContext";
import { useRouter } from "next/navigation";

export default function CartDrawer() {
    // 🟢 Cart Context से सारी चीज़ें निकालें
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const router = useRouter();

    // अगर कार्ट बंद है, तो कुछ भी रेंडर न करें
    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex justify-end">
            {/* ─── Background Overlay ─── */}
            <div
                className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity"
                onClick={() => setIsCartOpen(false)}
            />

            {/* ─── Drawer Panel ─── */}
            <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-navy-100 bg-navy-50/50">
                    <h2 className="text-xl font-extrabold font-serif text-navy-900 flex items-center gap-2">
                        <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        Your Cart
                    </h2>
                    <button onClick={() => setIsCartOpen(false)} className="p-2 text-navy-400 hover:text-navy-900 hover:bg-navy-100 rounded-full transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                    {cartItems.length === 0 ? (
                        <div className="text-center text-navy-400 mt-20 flex flex-col items-center">
                            <div className="w-20 h-20 bg-navy-50 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-10 h-10 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                            </div>
                            <p className="font-bold text-navy-900 mb-1">Your cart is empty.</p>
                            <p className="text-xs">Looks like you haven't added any recovery products yet.</p>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 items-center bg-white p-3 rounded-2xl border border-navy-100 shadow-sm">
                                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl border border-navy-50" />
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-navy-900 line-clamp-2 leading-tight">{item.name}</h4>
                                    <p className="text-gold-600 font-extrabold text-sm mt-1">₹{item.price.toLocaleString("en-IN")}</p>

                                    <div className="flex items-center justify-between mt-3">
                                        {/* Quantity Controls */}
                                        <div className="flex items-center border border-navy-200 rounded-lg bg-navy-50">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2.5 py-1 text-navy-500 hover:text-navy-900 font-bold">-</button>
                                            <span className="text-xs font-bold text-navy-900 w-6 text-center">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2.5 py-1 text-navy-500 hover:text-navy-900 font-bold">+</button>
                                        </div>

                                        <button onClick={() => removeFromCart(item.id)} className="text-[10px] bg-red-50 text-red-500 px-2 py-1 rounded-md font-bold uppercase tracking-widest hover:bg-red-100 transition-colors">
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer / Checkout Button */}
                {cartItems.length > 0 && (
                    <div className="p-6 bg-white border-t border-navy-100 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
                        <div className="flex justify-between items-end mb-4">
                            <span className="text-xs font-bold text-navy-400 uppercase tracking-widest">Total Amount</span>
                            <span className="text-3xl font-black font-serif text-navy-900">₹{cartTotal.toLocaleString("en-IN")}</span>
                        </div>

                        <button
                            onClick={() => {
                                setIsCartOpen(false);
                                // 🔴 यहाँ /shop/checkout कर दिया गया है 🔴
                                router.push("/shop/checkout");
                            }}
                            className="w-full py-4 bg-navy-900 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-navy-900/20 hover:bg-gold-400 hover:text-navy-900 transition-all uppercase tracking-widest flex items-center justify-center gap-2"
                        >
                            Proceed to Checkout
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}