"use client";

export default function SubscriptionCheckoutModal({ isOpen, onClose, planName = "Urban Care+ Pro", price = 24999 }: { isOpen: boolean; onClose: () => void; planName?: string; price?: number }) {
    if (!isOpen) return null;
    const emiAmount = Math.ceil(price / 3);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 modal-in">
                <button onClick={onClose} className="absolute top-4 right-4 text-navy-400 hover:text-navy-900">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <h3 className="text-navy-900 font-extrabold text-xl font-serif mb-6">Complete Your Subscription</h3>

                <div className="bg-navy-50 border border-navy-100 p-5 rounded-2xl mb-6">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-navy-500 text-xs font-bold uppercase tracking-wider">Plan</p>
                            <h4 className="text-navy-900 font-bold text-lg">{planName}</h4>
                        </div>
                        <div className="text-right">
                            <p className="text-navy-500 text-xs font-bold uppercase tracking-wider">Total</p>
                            <p className="text-navy-900 font-black text-xl font-serif">₹{price.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-navy-200 flex items-center gap-3">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                        <p className="text-emerald-700 text-xs font-bold">Pay in 3 Easy EMIs of ₹{emiAmount.toLocaleString()}/mo. No Cost EMI available via credit cards.</p>
                    </div>
                </div>

                <form className="space-y-4 mb-6">
                    <input type="text" placeholder="Cardholder Name" className="w-full px-4 py-3.5 bg-white border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500" />
                    <input type="tel" placeholder="Mobile Number" className="w-full px-4 py-3.5 bg-white border border-navy-200 rounded-xl text-sm focus:outline-none focus:border-gold-500" />
                </form>

                <button className="w-full py-4 bg-navy-900 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl shadow-lg hover:bg-navy-800 transition-all flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Pay Securely via Razorpay
                </button>
            </div>
        </div>
    );
}