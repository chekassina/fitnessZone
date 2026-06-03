import React from 'react';
import { ShoppingCart, Package, AlertTriangle, TrendingUp } from 'lucide-react';

export function EcommerceOverview() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-secondary-100 flex flex-col h-full">
      <h3 className="font-bold text-secondary-900 mb-4">E-Commerce Store</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-4 bg-primary-50 rounded-xl border border-primary-100 flex flex-col">
          <ShoppingCart className="w-5 h-5 text-primary-600 mb-2" />
          <span className="text-2xl font-black text-secondary-900">142</span>
          <span className="text-xs font-bold text-secondary-500 uppercase tracking-wider mt-1">Orders Today</span>
        </div>
        <div className="p-4 bg-secondary-50 rounded-xl border border-secondary-100 flex flex-col">
          <Package className="w-5 h-5 text-secondary-600 mb-2" />
          <span className="text-2xl font-black text-secondary-900">1,204</span>
          <span className="text-xs font-bold text-secondary-500 uppercase tracking-wider mt-1">Products in Stock</span>
        </div>
      </div>
      
      <h3 className="font-bold text-secondary-900 text-sm mb-3">Inventory Alerts</h3>
      <div className="flex-1 flex flex-col gap-2 mb-4">
        <div className="p-2 bg-rose-50 rounded-lg border border-rose-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
            <p className="text-[11px] font-bold text-rose-700">Whey Protein Isolate (2kg)</p>
          </div>
          <span className="text-[11px] font-black text-rose-800">4 LEFT</span>
        </div>
        <div className="p-2 bg-amber-50 rounded-lg border border-amber-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            <p className="text-[11px] font-bold text-amber-700">Yoga Mat V2 (Black)</p>
          </div>
          <span className="text-[11px] font-black text-amber-800">12 LEFT</span>
        </div>
      </div>

      <div className="mt-auto p-3 bg-emerald-50 rounded-lg border border-emerald-100 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
          <TrendingUp className="w-4 h-4 text-emerald-600" />
        </div>
        <div>
          <p className="text-xs font-bold text-emerald-800">Best Seller</p>
          <p className="text-[11px] font-semibold text-emerald-600">Pre-Workout Energy +</p>
        </div>
      </div>
    </div>
  );
}
