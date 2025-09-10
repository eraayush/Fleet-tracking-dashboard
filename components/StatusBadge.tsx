
import React from 'react';
import { VehicleStatus } from '../types';

interface StatusBadgeProps {
  status: VehicleStatus;
}

const statusStyles: { [key in VehicleStatus]: string } = {
  [VehicleStatus.DELIVERED]: 'bg-green-100 text-green-800',
  [VehicleStatus.EN_ROUTE]: 'bg-yellow-100 text-yellow-800',
  [VehicleStatus.IDLE]: 'bg-blue-100 text-blue-800',
  [VehicleStatus.ALL]: 'bg-gray-100 text-gray-800',
  [VehicleStatus.AVERAGE_SPEED]: 'bg-purple-100 text-purple-800',
  [VehicleStatus.TIMESTAMP]: 'bg-pink-100 text-pink-800',
};

const StatusBadge = ({ status } : StatusBadgeProps) => {
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status]}`}>
      {status.toLocaleUpperCase().replace('_', ' ')}
    </span>
  );
};

export default StatusBadge;
