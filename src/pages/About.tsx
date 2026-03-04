import React from 'react';
import { Shield, Target, Users, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-white py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">Our Mission</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            SmartCompare was founded with a simple goal: to make online shopping transparent and efficient. We believe you shouldn't have to visit ten different stores to find the best price.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">The Objective</h3>
            <p className="text-slate-600 leading-relaxed">
              We aggregate real-time data from hundreds of retailers to provide a comprehensive view of the market. Our algorithms normalize product data, ensuring that when you compare two items, you're looking at the exact same product across different vendors.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Affiliate Model</h3>
            <p className="text-slate-600 leading-relaxed">
              To keep our service free for users, we use an affiliate marketing model. When you click a "Buy Now" link and make a purchase, we may earn a small commission from the retailer. This does not affect the price you pay, and it allows us to keep our data unbiased and our platform running.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-white mb-2">500+</div>
              <div className="text-blue-100 font-bold uppercase tracking-wider text-xs">Retailers</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-2">1M+</div>
              <div className="text-blue-100 font-bold uppercase tracking-wider text-xs">Products</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-2">10M+</div>
              <div className="text-blue-100 font-bold uppercase tracking-wider text-xs">Price Checks</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white mb-2">30%</div>
              <div className="text-blue-100 font-bold uppercase tracking-wider text-xs">Avg. Savings</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
