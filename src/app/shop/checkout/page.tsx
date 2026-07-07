"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import PaymentGateway from "@/app/components/PaymentGateway"; // Path apne hisaab se check kar lena

export default function ShopCheckoutPage() {
    const router = useRouter();
    const { cartItems, cartTotal, setIsCartOpen } = useCart();

    const [formData, setFormData] = useState({ name: "", phone: "", address: "" });
    const [success, setSuccess] = useState(false);
    const [step, setStep] = useState(1);

    // Agar cart khali hai, toh wapas shop par bhej do
    useEffect(() => {
        setIsCartOpen(false); // Checkout pe aate hi sidebar band kar do
        if (cartItems.length === 0 && !success) {
            router.push("/shop");
        }
    }, [cartItems, router, success, setIsCartOpen]);

    const handlePaymentSuccess = () => {
        // Payment success hone par cart khali karo aur success screen dikhao
        localStorage.removeItem("urban_cart");
        setSuccess(true);
    };

    if (success) {
        return (
            <div className="min-h-screen bg-navy-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl p-10 text-center shadow-2xl max-w-md w-full fade-in">
                    <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-emerald-100 flex items-center justify-center">
                        <svg className="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-extrabold text-navy-900 font-serif mb-2">Order Placed Successfully!</h3>
                    <p className="text-navy-500 text-sm mb-8">
                        Thank you, <span className="font-bold">{formData.name}</span>. Your rehab products will be delivered to your address soon.
                    </p>
                    <button onClick={() => window.location.href = "/shop"} className="w-full px-6 py-3 bg-navy-900 text-white rounded-xl text-sm font-bold shadow-lg">
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) return null; // Agar redirect ho raha hai toh blank dikhao

    return (
        <div className="min-h-screen bg-navy-50 py-12 px-4 sm:px-6">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-extrabold font-serif text-navy-900 mb-8">Secure Checkout</h1>

                <div className="grid md:grid-cols-5 gap-8 items-start">

                    {/* Left Side: Shipping Details & Cart Summary */}
                    <div className="md:col-span-3 space-y-6">

                        {/* Shipping Form */}
                        <div className="bg-white rounded-2xl p-6 shadow-xl border border-navy-100">
                            <h3 className="text-lg font-bold text-navy-900 mb-4 border-b border-navy-50 pb-3">Shipping Details</h3>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="Full Name" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-navy-50 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500" />
                                    <input type="tel" placeholder="Mobile Number" required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full px-4 py-3 bg-navy-50 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500" />
                                </div>
                                <textarea placeholder="Complete Delivery Address" required rows={3} value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} className="w-full px-4 py-3 bg-navy-50 border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500" />
                            </div>
                        </div>

                        {/* Cart Items List */}
                        <div className="bg-white rounded-2xl p-6 shadow-xl border border-navy-100">
                            <h3 className="text-lg font-bold text-navy-900 mb-4 border-b border-navy-50 pb-3">Order Items</h3>
                            <div className="space-y-4">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex items-center gap-4">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-navy-100" />
                                        <div className="flex-1">
                                            <h4 className="text-sm font-bold text-navy-900">{item.name}</h4>
                                            <p className="text-xs text-navy-500">Qty: {item.quantity}</p>
                                        </div>
                                        <p className="text-sm font-bold text-navy-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Payment Gateway */}
                    <div className="md:col-span-2">
                        {formData.name && formData.phone && formData.address ? (
                            <PaymentGateway
                                amount={cartTotal}
                                orderId={`ORD-${Date.now().toString().slice(-6)}`}
                                patientName={formData.name}
                                onSuccess={handlePaymentSuccess}
                            />
                        ) : (
                            <div className="bg-white rounded-2xl p-8 text-center shadow-xl border border-navy-100">
                                <div className="w-16 h-16 mx-auto bg-navy-50 rounded-full flex items-center justify-center mb-4">
                                    <svg className="w-8 h-8 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                </div>
                                <h4 className="text-navy-900 font-bold">Address Required</h4>
                                <p className="text-xs text-navy-500 mt-2">Please fill your shipping details first to unlock the payment gateway.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}