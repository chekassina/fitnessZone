import React from 'react';
import { Store, Users, ShoppingBag, Briefcase, Activity } from 'lucide-react';

export function MarketplaceOverview() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-secondary-100 flex flex-col h-full">
      <h3 className="font-bold text-secondary-900 mb-4">Marketplace Overview</h3>
      <div className="flex-1 flex flex-col gap-4 justify-center">
        <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Store className="w-5 h-5 text-primary-500" />
            <span className="text-sm font-semibold text-secondary-700">Active Vendors</span>
          </div>
          <span className="text-sm font-bold text-secondary-900">42</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-primary-500" />
            <span className="text-sm font-semibold text-secondary-700">Active Trainers</span>
          </div>
          <span className="text-sm font-bold text-secondary-900">128</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 text-primary-500" />
            <span className="text-sm font-semibold text-secondary-700">Nutritionists</span>
          </div>
          <span className="text-sm font-bold text-secondary-900">14</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-primary-500" />
            <span className="text-sm font-semibold text-secondary-700">Products Listed</span>
          </div>
          <span className="text-sm font-bold text-secondary-900">452</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-primary-500" />
            <span className="text-sm font-semibold text-secondary-700">Services Listed</span>
          </div>
          <span className="text-sm font-bold text-secondary-900">89</span>
        </div>
      </div>
    </div>
  );
}
