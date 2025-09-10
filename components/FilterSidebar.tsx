import React from 'react';
import { FilterSidebarProps } from '../types';
import SidebarUpdateInfo from './SidebarUpdateInfo';
import StaticSidebar from './StaticSidebar';

const FilterSidebar = ({ stats, activeFilter, onFilterChange, lastUpdatedAgo, nextUpdateIn }: FilterSidebarProps) => {
  return (
    <aside className="w-full md:w-80 flex-shrink-0 space-y-6">
      <StaticSidebar stats={stats} activeFilter={activeFilter} onFilterChange={onFilterChange} />
      <SidebarUpdateInfo lastUpdatedAgo={lastUpdatedAgo} nextUpdateIn={nextUpdateIn} />
    </aside>
  );
};

export default FilterSidebar;