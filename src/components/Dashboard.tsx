import React from 'react';
import { 
  Users, UserCheck, DollarSign, ShoppingBag, 
  Store, UserPlus, ShoppingCart, CalendarCheck
} from 'lucide-react';
import { cn } from '../lib/utils';
import { RevenueChart } from './RevenueChart';
import { MembershipDistribution } from './MembershipDistribution';
import { RecentActivities } from './RecentActivities';
import { QuickActions } from './QuickActions';
import { MarketplaceOverview } from './MarketplaceOverview';
import { EcommerceOverview } from './EcommerceOverview';
import { AiInsights } from './AiInsights';
import { TopVendors } from './TopVendors';

export function Dashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Row 1: KPI Cards */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left side: Regular KPIs (3 cards) */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-secondary-100 flex flex-col justify-between h-28 relative overflow-hidden">
            <div className="flex items-center justify-between w-full">
              <p className="text-[10px] font-bold text-secondary-500 uppercase tracking-wider">Total Members</p>
              <Users className="w-4 h-4 opacity-40 text-primary-600" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto">
              <h3 className="text-xl font-black text-secondary-900 font-mono">2,845</h3>
              <span className="text-[10px] font-bold text-emerald-500">+12%</span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-secondary-100 flex flex-col justify-between h-28 relative overflow-hidden">
            <div className="flex items-center justify-between w-full">
              <p className="text-[10px] font-bold text-secondary-500 uppercase tracking-wider">Active Members</p>
              <UserCheck className="w-4 h-4 opacity-40 text-emerald-600" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto">
              <h3 className="text-xl font-black text-secondary-900 font-mono">2,512</h3>
              <span className="text-[10px] font-bold text-emerald-500">+5%</span>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-secondary-100 flex flex-col justify-between h-28 relative overflow-hidden">
            <div className="flex items-center justify-between w-full">
              <p className="text-[10px] font-bold text-secondary-500 uppercase tracking-wider">Trainer Bookings</p>
              <CalendarCheck className="w-4 h-4 opacity-40 text-cyan-600" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto">
              <h3 className="text-xl font-black text-secondary-900 font-mono">856</h3>
              <span className="text-[10px] font-bold text-emerald-500">+11%</span>
            </div>
          </div>
        </div>

        {/* Right side: Revenue KPIs (Larger, 3 cards) */}
        <div className="flex-1 lg:flex-[1.5] grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-secondary-200 flex flex-col justify-between h-28 relative overflow-hidden ring-1 ring-black/5">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-500/10 rounded-full blur-xl"></div>
            <div className="flex items-center justify-between w-full z-10">
              <p className="text-xs font-bold text-secondary-600 uppercase tracking-wider">Monthly Revenue</p>
              <DollarSign className="w-5 h-5 text-blue-500" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto z-10">
              <h3 className="text-2xl font-black text-secondary-900 font-mono">$124,500</h3>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md">+18%</span>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-secondary-200 flex flex-col justify-between h-28 relative overflow-hidden ring-1 ring-black/5">
             <div className="absolute -right-4 -top-4 w-16 h-16 bg-violet-500/10 rounded-full blur-xl"></div>
            <div className="flex items-center justify-between w-full z-10">
              <p className="text-xs font-bold text-secondary-600 uppercase tracking-wider">Product Sales</p>
              <ShoppingBag className="w-5 h-5 text-violet-500" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto z-10">
              <h3 className="text-2xl font-black text-secondary-900 font-mono">$34,200</h3>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md">+8%</span>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-secondary-200 flex flex-col justify-between h-28 relative overflow-hidden ring-1 ring-black/5">
             <div className="absolute -right-4 -top-4 w-16 h-16 bg-fuchsia-500/10 rounded-full blur-xl"></div>
            <div className="flex items-center justify-between w-full z-10">
              <p className="text-xs font-bold text-secondary-600 uppercase tracking-wider">Marketplace Rev</p>
              <Store className="w-5 h-5 text-fuchsia-500" />
            </div>
            <div className="flex items-baseline gap-2 mt-auto z-10">
              <h3 className="text-2xl font-black text-secondary-900 font-mono">$18,450</h3>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-md">+24%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Revenue Analytics, Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-secondary-100 shadow-sm p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-secondary-900">Revenue Analytics</h2>
                <p className="text-sm text-secondary-500">Monthly breakdown across all channels</p>
              </div>
              <select className="bg-secondary-50 border border-secondary-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500 text-secondary-700 font-medium">
                <option>Last 6 Months</option>
                <option>This Year</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="h-72 w-full flex-1">
              <RevenueChart />
            </div>
          </div>
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Row 3: Membership Distribution, Marketplace Overview, E-Commerce Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#1E1B4B] p-6 rounded-2xl shadow-xl flex flex-col text-white relative overflow-hidden h-full">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/10 blur-3xl"></div>
          <h2 className="text-lg font-bold text-white mb-2 z-10 relative">Membership Distribution</h2>
          <p className="text-sm text-primary-200/70 mb-4 z-10 relative">Platform subscriptions breakdown</p>
          <MembershipDistribution />
        </div>
        
        <div>
           <MarketplaceOverview />
        </div>
        
        <div>
           <EcommerceOverview />
        </div>
      </div>

      {/* Row 4: Recent Activities, AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-secondary-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-secondary-900">Recent Activities</h2>
              <p className="text-sm text-secondary-500">Latest platform events across the ecosystem</p>
            </div>
            <button className="text-sm border border-secondary-200 px-3 py-1.5 rounded-lg text-secondary-700 font-medium hover:bg-secondary-50 transition-colors">View All</button>
          </div>
          <div className="px-2">
            <RecentActivities />
          </div>
        </div>
        <div className="h-full">
          <AiInsights />
        </div>
      </div>

      {/* Row 5: Top Trainers, Top Products, Top Vendors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-secondary-100 shadow-sm p-6 flex flex-col h-full">
           <h2 className="text-lg font-bold text-secondary-900 mb-6">Top Trainers</h2>
           <div className="space-y-4 flex-1">
              {[
                { name: 'Marcus Thorne', role: 'Strength & Conditioning', bookings: 142, rating: 4.9, avatar: 'M' },
                { name: 'Elena Vance', role: 'Yoga & Pilates', bookings: 118, rating: 4.8, avatar: 'E' },
                { name: 'David Chen', role: 'HIIT Specialist', bookings: 95, rating: 4.7, avatar: 'D' },
                { name: 'Emma Davis', role: 'Personal Training', bookings: 84, rating: 4.9, avatar: 'E' },
              ].map((trainer, i) => (
                <div key={i} className="flex items-center justify-between p-3 hover:bg-secondary-50 rounded-lg transition-colors border border-transparent hover:border-secondary-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                      {trainer.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-secondary-900">{trainer.name}</p>
                      <p className="text-[11px] text-secondary-500">{trainer.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-secondary-900 border border-secondary-100 bg-white px-2 py-0.5 rounded shadow-sm">{trainer.bookings}x</p>
                    <p className="text-[10px] text-amber-500 font-bold mt-1">★ {trainer.rating}</p>
                  </div>
                </div>
              ))}
           </div>
           <button className="w-full mt-4 py-2 bg-secondary-50 hover:bg-secondary-100 text-sm font-bold text-secondary-700 rounded-lg transition-colors border border-secondary-200">
             View All Trainers
           </button>
        </div>
        
        <div className="bg-white rounded-2xl border border-secondary-100 shadow-sm p-6 flex flex-col h-full">
           <h2 className="text-lg font-bold text-secondary-900 mb-6">Best-Selling Products</h2>
           <div className="space-y-4 flex-1">
              {[
                { name: 'Whey Protein Isolate', category: 'Supplements', sales: 432, price: '$45.00', img: 'bg-blue-100' },
                { name: 'Pre-Workout Energy', category: 'Supplements', sales: 384, price: '$35.00', img: 'bg-rose-100' },
                { name: 'Pro Yoga Mat', category: 'Equipment', sales: 215, price: '$28.00', img: 'bg-emerald-100' },
                { name: 'Resistance Bands Set', category: 'Equipment', sales: 189, price: '$18.00', img: 'bg-amber-100' },
              ].map((product, i) => (
                <div key={i} className="flex items-center justify-between p-3 hover:bg-secondary-50 rounded-lg transition-colors border border-transparent hover:border-secondary-100">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", product.img)}>
                      <ShoppingBag className="w-5 h-5 text-secondary-600 opacity-50" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-secondary-900 line-clamp-1">{product.name}</p>
                      <p className="text-[11px] text-secondary-500">{product.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">{product.price}</p>
                    <p className="text-[10px] text-secondary-500 font-semibold mt-1">{product.sales} sold</p>
                  </div>
                </div>
              ))}
           </div>
           <button className="w-full mt-4 py-2 bg-secondary-50 hover:bg-secondary-100 text-sm font-bold text-secondary-700 rounded-lg transition-colors border border-secondary-200">
             View All Products
           </button>
        </div>

        <div>
           <TopVendors />
        </div>
      </div>
    </div>
  );
}
