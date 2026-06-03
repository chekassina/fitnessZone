import React from 'react';

export function MembershipDistribution() {
  return (
    <div className="flex-1 flex flex-col justify-center gap-6 h-full z-10 mt-2">
      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-primary-400"></div>
        <div className="flex-1">
          <p className="text-xs uppercase font-bold text-primary-300 tracking-wider">Premium Memberships</p>
          <div className="w-full bg-secondary-700 h-2 rounded-full mt-2 overflow-hidden">
            <div className="w-[45%] bg-primary-400 h-full rounded-full shadow-lg shadow-primary-500/50"></div>
          </div>
        </div>
        <span className="text-sm font-mono font-bold">45%</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-teal-400"></div>
        <div className="flex-1">
          <p className="text-xs uppercase font-bold text-teal-300 tracking-wider">Active Memberships</p>
          <div className="w-full bg-secondary-700 h-2 rounded-full mt-2 overflow-hidden">
            <div className="w-[32%] bg-teal-400 h-full rounded-full shadow-lg shadow-teal-500/50"></div>
          </div>
        </div>
        <span className="text-sm font-mono font-bold">32%</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-rose-400"></div>
        <div className="flex-1">
          <p className="text-xs uppercase font-bold text-rose-300 tracking-wider">Basic Memberships</p>
          <div className="w-full bg-secondary-700 h-2 rounded-full mt-2 overflow-hidden">
            <div className="w-[23%] bg-rose-400 h-full rounded-full shadow-lg shadow-rose-500/50"></div>
          </div>
        </div>
        <span className="text-sm font-mono font-bold">23%</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
        <div className="flex-1">
          <p className="text-xs uppercase font-bold text-amber-300 tracking-wider">Expired Memberships</p>
          <div className="w-full bg-secondary-700 h-2 rounded-full mt-2 overflow-hidden">
            <div className="w-[8%] bg-amber-400 h-full rounded-full shadow-lg shadow-amber-500/50"></div>
          </div>
        </div>
        <span className="text-sm font-mono font-bold">8%</span>
      </div>
    </div>
  );
}
