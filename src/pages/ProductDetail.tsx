import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ExternalLink, ShieldCheck, Truck, Info, ChevronRight } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleTrackClick = async (vendorId: number) => {
    try {
      await fetch('/api/track-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: id, vendor_id: vendorId })
      });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found.</div>;

  const specs = JSON.parse(product.specs || '{}');

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <span>Home</span>
          <ChevronRight className="w-4 h-4" />
          <span>Electronics</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-900 font-medium">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
              <img 
                src={product.image_url} 
                alt={product.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-4xl font-black text-slate-900 mb-4">{product.title}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-sm font-bold text-amber-700">4.8 (2.4k reviews)</span>
              </div>
              <span className="text-slate-400">|</span>
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> In Stock
              </span>
            </div>

            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="space-y-6 mb-10">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" /> Technical Specifications
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(specs).map(([key, value]: [string, any]) => (
                  <div key={key} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <span className="text-xs text-slate-400 uppercase tracking-wider font-bold block mb-1">{key}</span>
                    <span className="text-slate-900 font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-12">
          <h2 className="text-2xl font-black text-slate-900 mb-8">Compare Prices Across Stores</h2>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Store</th>
                  <th className="px-6 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Rating</th>
                  <th className="px-6 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Shipping</th>
                  <th className="px-6 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {product.prices.map((price: any, idx: number) => (
                  <tr key={price.id} className={`hover:bg-blue-50/30 transition-colors ${idx === 0 ? 'bg-emerald-50/20' : ''}`}>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg border border-slate-100 p-1 bg-white flex items-center justify-center overflow-hidden">
                          <img src={price.vendor_logo} alt={price.vendor_name} className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                        </div>
                        <span className="font-bold text-slate-900">{price.vendor_name}</span>
                        {idx === 0 && (
                          <span className="ml-2 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase rounded-md">Best Price</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-2xl font-black text-slate-900">${price.price.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="font-bold text-slate-700">{price.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2 text-slate-600 text-sm">
                        <Truck className="w-4 h-4" /> {price.shipping_info}
                      </div>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <a 
                        href={price.affiliate_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleTrackClick(price.vendor_id)}
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-100"
                      >
                        Buy Now <ExternalLink className="w-4 h-4" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
