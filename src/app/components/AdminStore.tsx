"use client";
import { useState, useEffect } from "react";

export default function AdminStore() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: "", price: "", category: "Equipment", stock: "" });

    const fetchProducts = async () => {
        setLoading(true);
        const res = await fetch("/api/admin/store");
        const data = await res.json();
        if (data.success) setProducts(data.data);
        setLoading(false);
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        await fetch("/api/admin/store", { method: "POST", body: JSON.stringify(formData) });
        setShowModal(false);
        fetchProducts();
    };

    return (
        <div className="bg-white rounded-3xl border border-navy-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="p-6 border-b border-navy-50 flex justify-between items-center">
                <h3 className="text-navy-900 font-extrabold text-lg font-serif">Urban Store Inventory</h3>
                <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-900 font-extrabold text-xs uppercase rounded-xl shadow-lg hover:shadow-gold-500/40 transition-all flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg> Add Product
                </button>
            </div>
            <div className="overflow-x-auto min-h-[300px]">
                {loading ? (
                    <div className="flex justify-center items-center h-40"><span className="text-navy-400 text-xs font-bold uppercase">Loading Inventory...</span></div>
                ) : (
                    <table className="w-full text-left">
                        <thead className="bg-navy-50/50 text-navy-400 text-[10px] font-extrabold uppercase tracking-widest">
                            <tr><th className="px-6 py-4">Product Name</th><th className="px-6 py-4">Category</th><th className="px-6 py-4">Price</th><th className="px-6 py-4">Stock</th></tr>
                        </thead>
                        <tbody className="divide-y divide-navy-50/50 text-sm">
                            {products.map(p => (
                                <tr key={p.id} className="hover:bg-navy-50/40">
                                    <td className="px-6 py-4 font-bold text-navy-900">{p.name}</td>
                                    <td className="px-6 py-4 text-xs font-medium text-navy-600">{p.category}</td>
                                    <td className="px-6 py-4 font-mono font-bold text-green-600">₹{p.price}</td>
                                    <td className="px-6 py-4 font-bold">{p.stock > 0 ? <span className="text-navy-900">{p.stock} Units</span> : <span className="text-red-500">Out of Stock</span>}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Add Product Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl">
                        <h2 className="text-lg font-extrabold text-navy-900 mb-4">Add New Product</h2>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <input required placeholder="Product Name" className="w-full p-3 bg-navy-50 rounded-xl border border-navy-100 text-sm" onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            <input required type="number" placeholder="Price (₹)" className="w-full p-3 bg-navy-50 rounded-xl border border-navy-100 text-sm" onChange={e => setFormData({ ...formData, price: e.target.value })} />
                            <input required type="number" placeholder="Stock Quantity" className="w-full p-3 bg-navy-50 rounded-xl border border-navy-100 text-sm" onChange={e => setFormData({ ...formData, stock: e.target.value })} />
                            <div className="flex gap-3 mt-6">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 p-3 bg-navy-50 text-navy-600 font-bold rounded-xl text-xs uppercase">Cancel</button>
                                <button type="submit" className="flex-1 p-3 bg-gold-400 text-navy-900 font-extrabold rounded-xl text-xs uppercase shadow-lg">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}