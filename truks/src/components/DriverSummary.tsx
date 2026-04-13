import type { Driver, DriverTotals } from "../types";

type DriverSummaryProps = {
  driver: Driver;
  totals: DriverTotals;
  onRemoveDriver: (driverId: string) => void;
};

export function DriverSummary({
  driver,
  totals,
  onRemoveDriver,
}: DriverSummaryProps) {
  return (
    <section className="panel driver-summary">
      <div className="heading-row">
        <div>
          <h2>Perfil de {driver.name}</h2>
          <p>
            {driver.truck ? `${driver.truck} · ${driver.phone}` : driver.phone}
          </p>
        </div>
        <button
          className="danger-button"
          type="button"
          onClick={() => onRemoveDriver(driver.id)}
        >
          Eliminar conductor
        </button>
      </div>
      {driver.notes && <p className="notes">Notas: {driver.notes}</p>}
      <div className="summary-grid">
        <div className="summary-card">
          <strong>{totals.miles}</strong>
          <span>Total millas</span>
        </div>
        <div className="summary-card">
          <strong>${totals.revenue.toFixed(2)}</strong>
          <span>Ingresos</span>
        </div>
        <div className="summary-card">
          <strong>${totals.gas.toFixed(2)}</strong>
          <span>Gasolina</span>
        </div>
        <div className="summary-card">
          <strong>${totals.expenses.toFixed(2)}</strong>
          <span>Gastos</span>
        </div>
        <div className="summary-card highlight">
          <strong>${totals.net.toFixed(2)}</strong>
          <span>Utilidad neta</span>
        </div>
      </div>
    </section>
  );
}
