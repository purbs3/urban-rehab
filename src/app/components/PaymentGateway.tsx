"use client";

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";

interface PaymentProps {
    amount: number;
    orderId: string;
    patientName: string;
    onSuccess: () => void;
}

export default function PaymentGateway({ amount, orderId, patientName, onSuccess }: PaymentProps) {
    const [paymentMethod, setPaymentMethod] = useState<"upi" | "card">("upi");
    const [isMobile, setIsMobile] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    // आपकी असली UPI ID यहाँ आएगी
    const upiId = "urbanrehab@ybl";
    const merchantName = "Urban Rehab NPRC";

    // 🔗 डायनामिक UPI लिंक (QR और मोबाइल बटन दोनों के लिए)
    const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&tr=${orderId}&am=${amount}&cu=INR`;

    useEffect(() => {
        // चेक करें कि यूज़र मोबाइल पर है या डेस्कटॉप पर
        if (window.innerWidth <= 768) {
            setIsMobile(true);
        }

        // 🟢 Razorpay Checkout Script लोड करें
        const loadScript = () => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.async = true;
            document.body.appendChild(script);
        };
        loadScript();
    }, []);

    // 🟢 असली Razorpay (Card/Netbanking) हैंडलर
    const handleRazorpay = async () => {
        setIsProcessing(true);

        try {
            // 1. बैकएंड से Razorpay Order ID मँगाएं
            const orderRes = await fetch("/api/razorpay/create-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: amount, receipt: orderId }),
            });

            const orderData = await orderRes.json();

            if (!orderData.success) {
                alert("Server error. Please try again.");
                setIsProcessing(false);
                return;
            }

            // 2. Razorpay Popup खोलें
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // Frontend Key
                amount: orderData.order.amount,
                currency: orderData.order.currency,
                name: "Urban Rehab",
                description: "Physiotherapy Consultation",
                image: "/urban-rehab-logo.png", // आपका लोगो
                order_id: orderData.order.id, // बैकएंड से मिली हुई ID
                handler: function (response: any) {
                    // पेमेंट सफल होने पर यह फंक्शन चलेगा
                    console.log("Payment Successful! Payment ID:", response.razorpay_payment_id);
                    setIsProcessing(false);
                    onSuccess(); // Checkout पेज को बता दें कि पेमेंट हो गया है
                },
                prefill: {
                    name: patientName,
                    email: "patient@urbanrehab.in", // डमी ईमेल, असली भी ले सकते हैं
                    contact: "9999999999" // असली नंबर भी भेज सकते हैं
                },
                theme: {
                    color: "#0a192f" // आपका Navy Blue कलर
                }
            };

            const rzp1 = new (window as any).Razorpay(options);

            rzp1.on("payment.failed", function (response: any) {
                alert("Payment Failed: " + response.error.description);
                setIsProcessing(false);
            });

            rzp1.open();
        } catch (error) {
            console.error("Razorpay Error:", error);
            alert("Something went wrong with the payment gateway.");
            setIsProcessing(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden">
            {/* ─── Tabs ─── */}
            <div className="flex border-b border-navy-100">
                <button
                    onClick={() => setPaymentMethod("upi")}
                    className={`flex-1 py-4 text-sm font-extrabold uppercase tracking-widest transition-colors ${paymentMethod === "upi" ? "bg-navy-50 text-emerald-600 border-b-2 border-emerald-500" : "text-navy-400 hover:text-navy-900"}`}
                >
                    UPI / QR Code
                </button>
                <button
                    onClick={() => setPaymentMethod("card")}
                    className={`flex-1 py-4 text-sm font-extrabold uppercase tracking-widest transition-colors ${paymentMethod === "card" ? "bg-navy-50 text-gold-600 border-b-2 border-gold-500" : "text-navy-400 hover:text-navy-900"}`}
                >
                    Cards / NetBanking
                </button>
            </div>

            <div className="p-6 sm:p-8">
                {/* ─── UPI TAB ─── */}
                {paymentMethod === "upi" && (
                    <div className="text-center fade-in">
                        <h4 className="text-navy-900 font-bold mb-1">Pay Securely via UPI</h4>
                        <p className="text-xs text-navy-500 mb-6">Zero extra charges. Instant confirmation.</p>

                        {isMobile ? (
                            // Mobile View: Direct Intent Button (No QR Code)
                            <div className="space-y-4">
                                <a
                                    href={upiLink}
                                    className="w-full flex items-center justify-center gap-3 py-4 bg-navy-900 text-white rounded-xl shadow-lg hover:bg-navy-800 transition-all"
                                >
                                    <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                                    <span className="font-extrabold text-sm uppercase tracking-widest">Pay ₹{amount} using UPI App</span>
                                </a>
                                <p className="text-[10px] text-navy-400 font-bold uppercase tracking-widest">Opens GPay, PhonePe, Paytm, etc.</p>

                                {/* Demo success button for testing */}
                                <button onClick={onSuccess} className="mt-4 text-xs text-emerald-500 underline">Simulate Success</button>
                            </div>
                        ) : (
                            // Desktop View: Show Dynamic QR Code
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-white border-2 border-navy-100 rounded-2xl shadow-inner mb-4 relative group">
                                    <div className="absolute inset-0 bg-gold-400/5 blur-xl group-hover:bg-gold-400/20 transition-all"></div>
                                    {/* Dynamic QR Code Generated Here */}
                                    <QRCodeSVG
                                        value={upiLink}
                                        size={180}
                                        bgColor={"#ffffff"}
                                        fgColor={"#0a192f"} // Navy Blue matching your theme
                                        level={"Q"}
                                    />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-1 rounded-md shadow-md">
                                        <img src="/urban-rehab-logo.png" className="w-8 h-8 object-contain" alt="Logo" />
                                    </div>
                                </div>
                                <p className="text-sm font-bold text-navy-900">Scan to pay <span className="text-emerald-600 text-lg">₹{amount}</span></p>
                                <p className="text-[10px] text-navy-400 font-bold uppercase tracking-widest mt-1">Order ID: {orderId}</p>

                                {/* Demo success button for testing */}
                                <button onClick={onSuccess} className="mt-6 px-4 py-2 bg-navy-50 text-navy-600 text-xs font-bold rounded-lg hover:bg-navy-100">I have paid (Simulate)</button>
                            </div>
                        )}
                    </div>
                )}

                {/* ─── CARD/RAZORPAY TAB ─── */}
                {paymentMethod === "card" && (
                    <div className="text-center fade-in py-4">
                        <div className="w-16 h-16 bg-navy-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-navy-100">
                            <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                        </div>
                        <h4 className="text-navy-900 font-bold mb-2">Standard Checkout</h4>
                        <p className="text-xs text-navy-500 mb-8 max-w-xs mx-auto">Supports all major Credit/Debit cards, NetBanking, Wallets, and EMI options via Razorpay.</p>

                        <button
                            onClick={handleRazorpay}
                            disabled={isProcessing}
                            className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm uppercase tracking-widest rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? "Connecting to Gateway..." : `Pay ₹${amount} Securely`}
                        </button>

                        <div className="flex justify-center items-center gap-3 mt-6 grayscale opacity-60">
                            <span className="text-[10px] font-bold text-navy-900 uppercase">Powered by Razorpay</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}