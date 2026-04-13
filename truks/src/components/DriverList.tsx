import type { Driver } from "../types";

type DriverListProps = {
  drivers: Driver[];
  selectedDriverId: string;
  onSelectDriver: (driverId: string) => void;
};

export function DriverList({
  drivers,
  selectedDriverId,
  onSelectDriver,
}: DriverListProps) {
  if (drivers.length === 0) {
    return (
      <p className="empty-state">
        No hay conductores. Agrega uno para empezar.
      </p>
    );
  }

  return (
    <div className="driver-list">
      {drivers.map((driver) => (
        <button
          key={driver.id}
          type="button"
          className={`driver-item ${driver.id === selectedDriverId ? "active" : ""}`}
          onClick={() => onSelectDriver(driver.id)}
        >
          <span>{driver.name}</span>
          <small>{driver.truck || "Sin placa"}</small>
        </button>
      ))}
    </div>
  );
}
