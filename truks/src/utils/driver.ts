import type { DriverTotals, Trip } from "../types";

export function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function calculateDriverTotals(trips: Trip[]): DriverTotals {
  const miles = trips.reduce((sum, trip) => sum + trip.miles, 0);
  const revenue = trips.reduce((sum, trip) => sum + trip.price, 0);
  const gas = trips.reduce((sum, trip) => sum + trip.gasBill, 0);
  const expenses = trips.reduce((sum, trip) => sum + trip.otherExpenses, 0);

  return {
    miles,
    revenue,
    gas,
    expenses,
    net: revenue - gas - expenses,
  };
}
