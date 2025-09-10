import { Vehicle, VehicleDetail, Statistics, VehicleStatus } from '../types';

const BASE_URL = 'https://case-study-26cf.onrender.com';

async function handleResponse<T,>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API call failed with status ${response.status}: ${errorText}`);
  }
  return response.json() as Promise<T>;
}

export const fetchVehicles = async (): Promise<Vehicle[]> => {
  try {
    const response = await fetch(`${BASE_URL}/api/vehicles`);
    const data = await handleResponse<any>(response);
    return data.data;
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    return [];
  }
};

export const fetchVehicleById = async (id: string): Promise<VehicleDetail | null> => {
  try {
    const response = await fetch(`${BASE_URL}/api/vehicles/${id}`);
    const result = await handleResponse<any>(response);
    return result.data;
  } catch (error) {
    console.error("Error fetching vehicle by ID:", error);
    return null;
  }
};
export const fetchStatistics = async (): Promise<Statistics | null> => {
  try {
    const response = await fetch(`${BASE_URL}/api/statistics`);
    const result = await handleResponse<any>(response);
    return result.data;
  } catch (error) {
    console.error("Error fetching statistics:", error);
    return null;
  }
};