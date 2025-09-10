import React from 'react';
import { VehicleStatus, FilterSidebarProps } from '../types';
import { ClockIcon, CarIcon, WifiIcon } from './icons';
import FilterOption from './FilterOption';
import StatCard from './StatCard';

function StaticSidebar({ stats, activeFilter, onFilterChange }: Omit<FilterSidebarProps, 'lastUpdatedAgo' | 'nextUpdateIn'>) {

  return (
    <>
      <div className="bg-white rounded-lg shadow p-4">
        <button className="w-full flex items-center justify-center space-x-1 bg-white border-2 text-green-600 font-medium py-2 px-4 rounded-lg">
          <WifiIcon className="w-8 h-8 text-green-600 pb-1 " />
          <span>Live Updates Active</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-4 space-y-4">
        <h3 className="font-bold text-gray-800">Filter by Status</h3>
        <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm">
          <FilterOption label="All" value={VehicleStatus.ALL} count={stats?.total || 0} active={activeFilter === VehicleStatus.ALL} onClick={onFilterChange} />
          <FilterOption label="Idle" value={VehicleStatus.IDLE} count={stats.delivered || 0} active={activeFilter === VehicleStatus.IDLE} onClick={onFilterChange} />
          <FilterOption label="En Route" value={VehicleStatus.EN_ROUTE} count={stats?.en_route || 0} active={activeFilter === VehicleStatus.EN_ROUTE} onClick={onFilterChange} />
          <FilterOption label="Delivered" value={VehicleStatus.DELIVERED} count={stats.delivered || 0} active={activeFilter === VehicleStatus.DELIVERED} onClick={onFilterChange} />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <h3 className="font-bold text-gray-800">Fleet Statistics</h3>
        <div className="grid grid-cols-2 gap-y-4 gap-x-2">
          <StatCard icon={<CarIcon className="w-6 h-6 text-blue-600" />} value={stats?.total || 0} label="Total Fleet" />
          <StatCard icon={<CarIcon className="w-6 h-6 text-blue-600" />} value={`${stats?.average_speed || 0}`} label="Avg Speed" />
          <StatCard icon={<CarIcon className="w-6 h-6 text-green-600" />} value={stats?.en_route || 0} label="Moving" />
          <StatCard icon={<ClockIcon className="w-6 h-6 text-gray-600" />} value={stats?.timestamp?.split('T')[1]?.slice(0,5) || '00:00'} label="Last Update" />
        </div>
      </div>
    </>
  );
};

export default React.memo(StaticSidebar);