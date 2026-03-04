import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ExternalLink, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: number;
    title: string;
    description: string;
    image_url: string;
    min_price: number;
    max_rating: number;
  };
}

export default function ProductCard({ product }: any) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={product.image_url} 
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span className="text-xs font-bold text-slate-700">{product.max_rating.toFixed(1)}</span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
          {product.title}
        </h3>
        <p className="mt-2 text-sm text-slate-500 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block uppercase tracking-wider font-semibold">Starts from</span>
            <span className="text-xl font-black text-slate-900">${product.min_price.toFixed(2)}</span>
          </div>
          
          <Link 
            to={`/product/${product.id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl transition-colors shadow-lg shadow-blue-200"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
