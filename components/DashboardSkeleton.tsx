import React from 'react';

type DashboardSkeletonProps = {
  count: number;
};

const DashboardSkeleton = ({ count }: DashboardSkeletonProps) => {
   console.log(count); 

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-4 sm:p-6 lg:p-8 animate-pulse">
      <header className="mb-6">
        <div className="h-8 w-2/5 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-1/4 bg-gray-200 rounded" />
      </header>
      <main className="flex flex-col md:flex-row gap-6">
        {/* Sidebar skeleton */}
        <div className="flex flex-col gap-4 w-full md:w-1/4">
          <div className="h-14 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-200 rounded" />
        </div>
        
        {/* Table skeleton */}
        <div className="flex-1">
          <div className="h-8 w-1/3 bg-gray-200 rounded mb-4" />
          <div className="space-y-2 border p-2">
            {[...Array(count)].map((_, i) => (
              <div key={i} className="h-14 bg-gray-200 rounded" />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardSkeleton;
