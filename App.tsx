import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Vehicle, VehicleDetail, Statistics, VehicleStatus } from './types';
import { fetchVehicles, fetchVehicleById, fetchStatistics } from './services/api';
import { useWebSocket } from './hooks/useWebSocket';
import FilterSidebar from './components/FilterSidebar';
import VehicleTable from './components/VehicleTable';
import VehicleDetailModal from './components/VehicleDetailModal';
import DashboardSkeleton from './components/DashboardSkeleton';

const App = () => {
  const [allVehicles, setAllVehicles] = useState<Vehicle[]>([]);
  const [stats, setStats] = useState<Statistics | null >(null);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleDetail | null>(null);
  const [activeFilter, setActiveFilter] = useState<VehicleStatus>(VehicleStatus.ALL);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdateTime, setLastUpdateTime] = useState<Date>(new Date());
  const [secondsSinceUpdate, setSecondsSinceUpdate] = useState(0);
  const [secondsToNextUpdate, setSecondsToNextUpdate] = useState(180);

  const isInitialLoadComplete = useRef(false);

  const filteredVehicles = useMemo(() => {
    if (activeFilter === VehicleStatus.ALL) {
      return allVehicles;
    }
    return allVehicles.filter(v => v.status === activeFilter);
  }, [allVehicles, activeFilter]);

  const handleWebSocketMessage = useCallback((data: any) => {
    // Ignore WebSocket messages until the initial data fetch is complete
    // to prevent a race condition where an early message wipes the state.
    if (!isInitialLoadComplete.current) {
      console.log('Ignoring WebSocket message during initial data load.');
      return;
    }

    if (Array.isArray(data.data)) {
      setAllVehicles(data.data);
    } else {
      console.warn('Received unexpected WebSocket data structure:', data.message);
      return; // Early exit if data format is unknown
    }

    setLastUpdateTime(new Date());
    setSecondsSinceUpdate(0);
    setSecondsToNextUpdate(180);
  }, []);

  const { isConnected } = useWebSocket(handleWebSocketMessage);

  // Initial API call to fetch vehicles and statistics when the app loads.
  // This is necessary to populate the dashboard with initial data.
  // The WebSocket integration below only updates vehicle data in real-time after this initial load.
  // There is no duplicate API call; WebSocket does not fetch data via API, it only updates state with new data from the server.
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setIsLoading(true);
        const [vehiclesData, statsData] = await Promise.all([fetchVehicles(), fetchStatistics()]);
        setAllVehicles(vehiclesData);
        setStats(statsData);
        setLastUpdateTime(new Date());
      } catch (e) {
        setError('Failed to load initial data.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    // This effect runs whenever `isLoading` changes.
    // We set the "initial load complete" flag only after the loading is finished
    // and the component has re-rendered, ensuring we don't process WebSocket
    // messages prematurely.
    if (!isLoading && !isInitialLoadComplete.current) {
      isInitialLoadComplete.current = true;
    }
  }, [isLoading]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsSinceUpdate(s => s + 1);
      setSecondsToNextUpdate(s => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [lastUpdateTime]);

  const handleVehicleClick = async (id: string) => {
    try {
      const vehicleDetail = await fetchVehicleById(id);
      setSelectedVehicle(vehicleDetail);
      setIsModalOpen(true);
    } catch (e) {
      setError('Failed to load vehicle details.');
      console.error(e);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVehicle(null);
  };

  const formatTime = (totalSeconds: number) => {
    if (totalSeconds < 60) return `${totalSeconds}s`;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
  }

  if (isLoading) {
    // Show shimmer skeleton while loading
    return <DashboardSkeleton count = {12} />;
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen text-xl font-semibold text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-4 sm:p-6 lg:p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Fleet Tracking Dashboard</h1>
        <p className="text-gray-500">Real-time vehicle monitoring • LogiNext Case Study</p>
      </header>
      <main className="flex flex-col md:flex-row gap-6">
        <FilterSidebar
          stats={stats}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          lastUpdatedAgo={formatTime(secondsSinceUpdate)}
          nextUpdateIn={`~${Math.floor(secondsToNextUpdate / 60)} minutes`}
        />
        <VehicleTable
          vehicles={filteredVehicles}
          onVehicleClick={handleVehicleClick}
          isConnected={isConnected}
        />
      </main>
      <VehicleDetailModal
        isOpen={isModalOpen}
        onRequestClose={handleCloseModal}
        vehicle={selectedVehicle}
      />
    </div>
  );
};

export default App;