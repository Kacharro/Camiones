import type { Trip } from "../types";
import { TripCard } from "./TripCard";

type TripListProps = {
  trips: Trip[];
  onRemoveTrip: (tripId: string) => void;
};

export function TripList({ trips, onRemoveTrip }: TripListProps) {
  if (trips.length === 0) {
    return (
      <p className="empty-state">
        Aún no hay viajes registrados para este conductor.
      </p>
    );
  }

  return (
    <div className="trip-list">
      {trips.map((trip) => (
        <TripCard key={trip.id} trip={trip} onRemove={onRemoveTrip} />
      ))}
    </div>
  );
}
