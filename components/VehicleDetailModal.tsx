
import React from 'react';
import Modal from 'react-modal';
import { VehicleDetailModalProps } from '../types';
import StatusBadge from './StatusBadge';
import ProgressBar from './ProgressBar';
import {
  CarIcon, UserIcon, CheckCircleIcon, SpeedometerIcon, PhoneIcon, PinIcon, BatteryIcon, FuelIcon, ClockIcon
} from './icons';
import { formatLocation } from '@/utilites/utilites';


const VehicleDetailModal = ({ isOpen, onRequestClose, vehicle }: VehicleDetailModalProps) => {

  if (!vehicle) return null;

  const DetailCard = ({ icon, label, children }: { icon: React.ReactNode, label: string, children: React.ReactNode }) => (
    <div className="bg-gray-100 p-4 rounded-lg flex-1 border-l-4 border-l-indigo-500">
      <div className="flex items-center space-x-2 text-gray-500 text-xs uppercase mb-2">
        {icon}
        <span>{label}</span>
      </div>
      <div className="font-semibold text-gray-800">
        {children}
      </div>
    </div>
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).replace(',', ',');
  }

  const batteryColor = vehicle.batteryLevel < 20 ? 'bg-red-500' : 'bg-green-500';
  const fuelColor = vehicle.fuelLevel < 20 ? 'bg-red-500' : 'bg-orange-500';

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Vehicle Details"
      className="bg-white rounded-lg shadow-xl max-w-2xl w-full m-auto focus:outline-none"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
      preventScroll={false}
    >
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-3">
              <CarIcon className="w-8 h-8 text-gray-700" />
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{vehicle.vehicleNumber}</h2>
                <p className="text-sm text-gray-500">
                  {vehicle.driverName} • <span className="capitalize">{vehicle.status.toLowerCase()}</span>
                </p>
              </div>
            </div>
          </div>
          <button onClick={onRequestClose} className="text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <DetailCard icon={<CheckCircleIcon className="w-4 h-4" />} label="Status">
            <StatusBadge status={vehicle.status} />
          </DetailCard>
          <DetailCard icon={<SpeedometerIcon className="w-4 h-4" />} label="Current Speed">
            <p>{vehicle.speed} mph</p>
          </DetailCard>
          <DetailCard icon={<UserIcon className="w-4 h-4" />} label="Driver">{vehicle.driverName}</DetailCard>
          <DetailCard icon={<PhoneIcon className="w-4 h-4" />} label="Phone">{vehicle.driverPhone}</DetailCard>
          <DetailCard icon={<PinIcon className="w-4 h-4" />} label="Destination">{vehicle.destination}</DetailCard>
          <DetailCard icon={<PinIcon className="w-4 h-4" />} label="Location">{formatLocation(vehicle.currentLocation)}</DetailCard>
          <DetailCard icon={<BatteryIcon className="w-4 h-4" />} label="Battery Level">
            <div className="flex items-center space-x-2">
              <span className="font-bold">{vehicle.batteryLevel}%</span>
              <ProgressBar value={vehicle.batteryLevel} colorClass={batteryColor} />
            </div>
          </DetailCard>
          <DetailCard icon={<FuelIcon className="w-4 h-4" />} label="Fuel Level">
            <div className="flex items-center space-x-2">
              <span className="font-bold">{vehicle.fuelLevel}%</span>
              <ProgressBar value={vehicle.fuelLevel} colorClass={fuelColor} />
            </div>
          </DetailCard>
          <DetailCard icon={<ClockIcon className="w-4 h-4" />} label="Last Updated">
            {formatDate(vehicle.lastUpdated)}
          </DetailCard>
        </div>
      </div>
    </Modal>
  );
};

export default VehicleDetailModal;
