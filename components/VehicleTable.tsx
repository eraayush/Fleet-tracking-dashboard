import React from 'react';
import { VehicleTableProps } from '../types';
import StatusBadge from './StatusBadge';
import { formatLocation } from '@/utilites/utilites';


const VehicleTable = ({ vehicles, onVehicleClick, isConnected } : VehicleTableProps ) => {
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).replace(',',',');
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 flex-1">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Vehicles ({vehicles.length})</h2>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-sm font-medium text-gray-600">Live</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-4 py-3">Vehicle</th>
              <th scope="col" className="px-4 py-3">Driver</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3">Speed</th>
              <th scope="col" className="px-4 py-3">Destination</th>
              <th scope="col" className="px-4 py-3">ETA</th>
              <th scope="col" className="px-4 py-3">Last Update</th>
              <th scope="col" className="px-4 py-3">Location</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.length > 0 ? (
              vehicles.map((vehicle) => (
                <tr 
                  key={vehicle.id} 
                  className="bg-white border-b hover:bg-gray-50 cursor-pointer"
                  onClick={() => onVehicleClick(vehicle.id)}
                >
                  <td className="px-4 py-4 font-medium text-blue-600 whitespace-nowrap">{vehicle.id}</td>
                  <td className="px-4 py-4 text-gray-800">{vehicle.driverName}</td>
                  <td className="px-4 py-4">
                    <StatusBadge status={vehicle.status} />
                  </td>
                  <td className="px-4 py-4">
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{vehicle.speed} mph</span>
                  </td>
                  <td className="px-4 py-4 text-gray-800">{vehicle.destination}</td>
                  <td className="px-4 py-4 text-gray-800">{vehicle.estimatedArrival || '-'}</td>
                  <td className="px-4 py-4 text-gray-800">{formatDate(vehicle.lastUpdated)}</td>
                  <td className="px-4 py-4 text-gray-800">{formatLocation(vehicle.currentLocation)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-10 text-gray-500">
                  No vehicles to display.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VehicleTable;