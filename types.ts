export interface FilterSidebarProps {
  filter?: string;
  stats: Statistics | null;
  activeFilter: VehicleStatus;
  onFilterChange: (status: VehicleStatus) => void;
  lastUpdatedAgo: string;
  nextUpdateIn: string;
}

export enum VehicleStatus {
  ALL = 'total',
  IDLE = 'idle',
  EN_ROUTE = 'en_route',
  DELIVERED = 'delivered',
  AVERAGE_SPEED = "average_speed",
  TIMESTAMP = "timestamp"
}

export interface Vehicle {
  id: string;
  driverName: string;
  status: VehicleStatus;
  speed: number;
  destination: string;
  estimatedArrival: string | null;
  lastUpdated: string;
  currentLocation: { lat: number; lng: number; };
}

export interface VehicleDetail extends Vehicle {
  vehicleNumber: string;
  driverPhone: string;
  batteryLevel: number;
  fuelLevel: number;
}

export interface Statistics {
  total: number;
  idle: number;
  en_route: number;
  delivered: number;
  average_speed: number;
  timestamp: string;
}

export interface VehicleTableProps {
  vehicles: Vehicle[];
  onVehicleClick: (id: string) => void;
  isConnected: boolean;
}

export interface VehicleDetailModalProps {
  isOpen: boolean;
  onRequestClose: () => void;
  vehicle: VehicleDetail | null;
}
