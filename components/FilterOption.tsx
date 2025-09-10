import React from "react";
import { VehicleStatus } from "../types";

interface FilterOptionProps {
  label: string;
  value: VehicleStatus;
  count: number;
  active: boolean;
  onClick: (status: VehicleStatus) => void;
}

const FilterOption = ({ label, value, count, active, onClick }: FilterOptionProps) => {
  const statusColors = {
    [VehicleStatus.ALL]: 'bg-gray-400',
    [VehicleStatus.IDLE]: 'bg-gray-400',
    [VehicleStatus.EN_ROUTE]: 'bg-blue-500',
    [VehicleStatus.DELIVERED]: 'bg-green-500',
  };
  return (
    <button
      type="button"
      className={`flex items-center gap-2 w-full p-2 border rounded-lg transition-colors duration-150 ${active ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white"}`}
      onClick={() => onClick(value)}
      aria-pressed={active}
    >
      <span className="flex items-center gap-2">
        <span className={`inline-block w-3 h-3 rounded-full ${statusColors[value]}`}></span>
        <span className={`font-semibold ${active ? "text-blue-700" : "text-gray-700"}`}>{label}</span>
      </span>
      <span className={`font-bold ${active ? "text-blue-700" : "text-gray-900"}`}>({count})</span>
    </button>
  );
};

export default FilterOption;