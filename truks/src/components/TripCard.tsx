import type { Trip } from "../types";

type TripCardProps = {
  trip: Trip;
  onRemove: (tripId: string) => void;
};

export function TripCard({ trip, onRemove }: TripCardProps) {
  return (
    <article className="trip-card">
      <div className="trip-row">
        <div>
          <h4>
            {trip.origin} → {trip.destination}
          </h4>
          <p className="trip-date">{trip.date}</p>
        </div>
        <button
          type="button"
          className="text-button"
          onClick={() => onRemove(trip.id)}
        >
          Eliminar
        </button>
      </div>
      <div className="trip-detail-grid">
        <div>
          <span>Millas</span>
          <strong>{trip.miles}</strong>
        </div>
        <div>
          <span>Precio</span>
          <strong>${trip.price.toFixed(2)}</strong>
        </div>
        <div>
          <span>Gasolina</span>
          <strong>${trip.gasBill.toFixed(2)}</strong>
        </div>
        <div>
          <span>Gastos</span>
          <strong>${trip.otherExpenses.toFixed(2)}</strong>
        </div>
      </div>
      {trip.notes && <p className="trip-notes">Notas: {trip.notes}</p>}
    </article>
  );
}
