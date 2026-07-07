"use client";

import { useState, useCallback } from "react";
import { useLanguage } from "@/lib/i18n";
import { useCart } from "@/lib/CartContext";
import CartDrawer from "./CartDrawer";

const categories = ["All", "Equipment", "Supports", "Therapy", "Wellness"];

const products = [
  {
    id: 1,
    name: "Premium Resistance Band Set",
    nameHi: "प्रीमियम रेसिस्टेंस बैंड सेट",
    category: "Equipment",
    price: 1299,
    originalPrice: 1999,
    rating: 4.8,
    reviews: 234,
    image: "https://5.imimg.com/data5/PA/CJ/MY-48000058/toning-tube-resistance-band-set.jpg",
    bestseller: true,
    tag: "Best Seller",
    tagColor: "bg-gold-400 text-navy-900",
    features: ["5 resistance levels", "Latex-free", "Carry bag included"],
  },
  {
    id: 2,
    name: "Foam Roller - High Density",
    nameHi: "फोम रोलर - हाई डेंसिटी",
    category: "Equipment",
    price: 899,
    originalPrice: 1499,
    rating: 4.7,
    reviews: 189,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVzbv_7_amQg85pmZhFSNBXtfgyZNCcD9qzVPFh8IAlw&s",
    bestseller: false,
    tag: "40% Off",
    tagColor: "bg-emerald-500 text-white",
    features: ["Deep tissue massage", "Durable EVA foam", "60cm length"],
  },
  {
    id: 3,
    name: "Knee Support Brace - Pro",
    nameHi: "नी सपोर्ट ब्रेस - प्रो",
    category: "Supports",
    price: 1599,
    originalPrice: 2499,
    rating: 4.9,
    reviews: 312,
    image: "https://5.imimg.com/data5/SELLER/Default/2024/4/412387937/EY/PD/LJ/218881536/gel-pads-professional-knee-protect-and-pain-relief-adjustable-knee-support-brace.jpg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    bestseller: true,
    tag: "Best Seller",
    tagColor: "bg-gold-400 text-navy-900",
    features: ["Adjustable compression", "Breathable fabric", "Silicone grip"],
  },
  {
    id: 4,
    name: "TENS Unit - Digital",
    nameHi: "टेंस यूनिट - डिजिटल",
    category: "Therapy",
    price: 2999,
    originalPrice: 4999,
    rating: 4.6,
    reviews: 156,
    image: "https://5.imimg.com/data5/SELLER/Default/2026/5/609979375/OJ/CC/LM/78123751/pocket-tens-2-channel-1000x1000.jpg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    bestseller: false,
    tag: "Clinical Grade",
    tagColor: "bg-blue-500 text-white",
    features: ["8 massage modes", "Rechargeable", "2 channel output"],
  },
  {
    id: 5,
    name: "Posture Corrector Belt",
    nameHi: "पोस्चर करेक्टर बेल्ट",
    category: "Supports",
    price: 799,
    originalPrice: 1299,
    rating: 4.5,
    reviews: 445,
    image: "https://5.imimg.com/data5/SELLER/Default/2024/7/434039342/ML/BM/EF/65662623/posture-corrector-belt-1000x1000.jpg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    bestseller: false,
    tag: "Popular",
    tagColor: "bg-purple-500 text-white",
    features: ["Adjustable straps", "Invisible under clothes", "Back support"],
  },
  {
    id: 6,
    name: "Hot & Cold Therapy Pack",
    nameHi: "हॉट एंड कोल्ड थेरेपी पैक",
    category: "Therapy",
    price: 599,
    originalPrice: 999,
    rating: 4.7,
    reviews: 278,
    image: "https://5.imimg.com/data5/ANDROID/Default/2026/2/584680421/YH/GE/NP/65374544/product-jpeg-1000x1000.jpg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    bestseller: false,
    tag: "Essential",
    tagColor: "bg-teal-500 text-white",
    features: ["Dual therapy", "Reusable gel", "Adjustable wrap"],
  },
  {
    id: 7,
    name: "Exercise Ball - Anti-Burst",
    nameHi: "एक्सरसाइज बॉल - एंटी-बर्स्ट",
    category: "Equipment",
    price: 1199,
    originalPrice: 1799,
    rating: 4.6,
    reviews: 198,
    image: "https://5.imimg.com/data5/ANDROID/Default/2021/8/YW/VT/DP/49369868/product-jpeg-500x500.jpg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    bestseller: false,
    tag: "New",
    tagColor: "bg-navy-700 text-white",
    features: ["Anti-burst rated", "Pump included", "Multiple sizes"],
  },
  {
    id: 8,
    name: "Massage Gun - Pro Elite",
    nameHi: "मसाज गन - प्रो एलीट",
    category: "Wellness",
    price: 4999,
    originalPrice: 7999,
    rating: 4.9,
    reviews: 89,
    image: "https://5.imimg.com/data5/SELLER/Default/2025/10/551881495/IL/PI/EN/14717938/facial-gun-massager-1000x1000.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    bestseller: true,
    tag: "Premium",
    tagColor: "bg-gold-400 text-navy-900",
    features: ["6 speed levels", "4 attachments", "Quiet motor"],
  },
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const { lang } = useLanguage();
  const { cartCount, addToCart, setIsCartOpen, isCartOpen } = useCart();

  const handleAddToCart = (product: any) => {
    try {
      addToCart({
        id: product.id.toString(),
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image
      });
      setSelectedProduct(null);
    } catch (err) {
      console.error("Cart Add Error:", err);
    }
  };

  const filtered = activeCategory === "All" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <section id="shop" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-gold-50/80 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-50 text-navy-600 text-[11px] font-bold tracking-[0.2em] uppercase rounded-full mb-5 border border-navy-100">
              <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
              Rehab Essentials
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-serif text-navy-900 mb-4 leading-tight">
              Shop Premium <span className="text-gold-500">Recovery Products</span>
            </h2>
            <p className="text-navy-400 text-base sm:text-lg leading-relaxed">
              Clinician-recommended equipment and accessories to accelerate your recovery journey.
            </p>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="shrink-0 inline-flex items-center gap-2.5 px-5 py-3 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-navy-800 transition-all shadow-lg shadow-navy-900/15 group relative"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {lang === "en" ? "View Cart" : "कार्ट देखें"}
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-gold-400 text-navy-900 text-xs font-extrabold rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat
                ? "bg-navy-900 text-white shadow-lg shadow-navy-900/15"
                : "bg-navy-50 text-navy-500 hover:bg-navy-100 border border-navy-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group card-hover bg-white rounded-2xl border-2 border-navy-100/80 hover:border-gold-300/60 overflow-hidden transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-square bg-navy-50 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 ${product.tagColor} text-[10px] font-extrabold rounded-md uppercase tracking-wide shadow-sm`}>
                    {product.tag}
                  </span>
                </div>
                <div className="absolute inset-0 bg-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 bg-white text-navy-900 text-xs font-bold rounded-lg shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {lang === "en" ? "Quick View" : "जल्दी देखें"}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <span className="text-[10px] font-bold text-gold-600 uppercase tracking-[0.15em] mb-1.5 block">
                  {product.category}
                </span>
                <h3 className="text-[14px] font-bold text-navy-900 mb-2 leading-snug group-hover:text-gold-600 transition-colors line-clamp-2">
                  {lang === "en" ? product.name : product.nameHi}
                </h3>

                <div className="flex items-center gap-1.5 mb-3 flex-1">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className={`w-3 h-3 ${i < Math.floor(product.rating) ? "text-gold-400" : "text-navy-200"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[11px] text-navy-400">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-navy-100/80 mt-auto">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-navy-900 font-serif">₹{product.price.toLocaleString("en-IN")}</span>
                    <span className="text-navy-400 line-through text-xs">₹{product.originalPrice.toLocaleString("en-IN")}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    className="w-9 h-9 bg-navy-900 text-white rounded-lg hover:bg-gold-500 transition-colors flex items-center justify-center group/btn"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-navy-50 text-navy-700 font-bold text-sm rounded-xl hover:bg-navy-100 transition-all border border-navy-100 group shadow-sm"
          >
            {lang === "en" ? "View All Products" : "सभी प्रोडक्ट्स देखें"}
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* ─── Product Details Modal ─── */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />

          {/* 🔴 UPDATE: max-h-[90vh], overflow-y-auto जोड़ा गया ताकि मोडल मोबाइल पर सही से स्क्रॉल हो */}
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-y-auto custom-scrollbar modal-in z-10 flex flex-col md:flex-row">

            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 bg-white shadow-md md:bg-navy-50 rounded-full flex items-center justify-center text-navy-900 hover:bg-navy-200 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            {/* Image Side - 🔴 UPDATE: h-64 md:h-auto shrink-0 जोड़ा ताकि मोबाइल पर इमेज आधी जगह ले और टेक्स्ट नीचे दिखे */}
            <div className="w-full md:w-1/2 h-64 md:h-auto shrink-0 bg-navy-50 relative">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1.5 ${selectedProduct.tagColor} text-xs font-extrabold rounded-lg uppercase tracking-wide shadow-md`}>
                  {selectedProduct.tag}
                </span>
              </div>
            </div>

            {/* Content Side - 🔴 UPDATE: flex-1 जोड़ा गया */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col flex-1 bg-white">
              <span className="text-xs font-bold text-gold-600 uppercase tracking-widest mb-2 block">
                {selectedProduct.category}
              </span>
              <h3 className="text-2xl font-extrabold font-serif text-navy-900 mb-3 leading-tight">
                {lang === "en" ? selectedProduct.name : selectedProduct.nameHi}
              </h3>

              <div className="flex items-center gap-1.5 mb-4 border-b border-navy-100 pb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className={`w-4 h-4 ${i < Math.floor(selectedProduct.rating) ? "text-gold-400" : "text-navy-200"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs font-semibold text-navy-400">({selectedProduct.reviews} reviews)</span>
              </div>

              <p className="text-navy-500 text-sm mb-6 leading-relaxed">
                Premium clinical-grade equipment trusted by Urban Rehab therapists to accelerate your physical recovery and enhance daily mobility.
              </p>

              <ul className="mb-8 space-y-3">
                {selectedProduct.features.map(f => (
                  <li key={f} className="text-sm font-medium text-navy-700 flex items-center gap-3">
                    <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-3xl font-black text-navy-900 font-serif">₹{selectedProduct.price.toLocaleString("en-IN")}</span>
                  <span className="text-navy-400 line-through text-base">₹{selectedProduct.originalPrice.toLocaleString("en-IN")}</span>
                </div>
                <button
                  onClick={() => handleAddToCart(selectedProduct)}
                  className="w-full py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-gold-500/20 hover:from-gold-400 hover:to-gold-300 transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  {lang === "en" ? "Add to Cart" : "कार्ट में जोड़ें"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CartDrawer />
    </section>
  );
}