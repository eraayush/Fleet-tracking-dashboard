import React from "react";

interface StatCardProps { 
  icon: React.ReactNode; 
  value: string | number; 
  label: string 
}

const StatCard = ({ icon, value, label }: StatCardProps) => (
  <div className="flex items-center space-x-3">
    <div className="bg-blue-100 p-2 rounded-lg">{icon}</div>
    <div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-500 uppercase">{label}</p>
    </div>
  </div>
);

export default StatCard;