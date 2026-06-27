import React, { createContext, useContext, useState } from 'react';

export type Vehicle = {
  id: string;
  name: string;
  model: string;
  batteryPercent: number;
  rangeKm: number;
  locked: boolean;
  climateOn: boolean;
  charging: boolean;
  targetTemp: number;
  seatHeatDriver: boolean;
  seatHeatPassenger: boolean;
};

type VehicleContextType = {
  vehicles: Vehicle[];
  updateVehicle: (id: string, patch: Partial<Vehicle>) => void;
};

const VehicleContext = createContext<VehicleContextType | null>(null);

const initialVehicles: Vehicle[] = [
  {
    id: 'v1',
    name: 'Volt S Pro',
    model: 'S Pro',
    batteryPercent: 82,
    rangeKm: 430,
    locked: true,
    climateOn: false,
    charging: false,
    targetTemp: 20,
    seatHeatDriver: false,
    seatHeatPassenger: false,
  },
  {
    id: 'v2',
    name: 'Volt Urban',
    model: 'Urban',
    batteryPercent: 41,
    rangeKm: 198,
    locked: false,
    climateOn: true,
    charging: true,
    targetTemp: 22,
    seatHeatDriver: true,
    seatHeatPassenger: false,
  },
];

export function VehicleProvider({ children }: { children: React.ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);

  function updateVehicle(id: string, patch: Partial<Vehicle>) {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...patch } : v))
    );
  }

  return (
    <VehicleContext.Provider value={{ vehicles, updateVehicle }}>
      {children}
    </VehicleContext.Provider>
  );
}

export function useVehicles() {
  const ctx = useContext(VehicleContext);
  if (!ctx) throw new Error('useVehicles must be used inside VehicleProvider');
  return ctx;
}
