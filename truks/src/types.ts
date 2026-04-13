export type Trip = {
  id: string;
  date: string;
  origin: string;
  destination: string;
  miles: number;
  price: number;
  gasBill: number;
  otherExpenses: number;
  notes: string;
};

export type Driver = {
  id: string;
  name: string;
  phone: string;
  truck: string;
  notes: string;
  trips: Trip[];
};

export type DriverFormState = {
  name: string;
  phone: string;
  truck: string;
  notes: string;
};

export type TripFormState = {
  date: string;
  origin: string;
  destination: string;
  miles: string;
  price: string;
  gasBill: string;
  otherExpenses: string;
  notes: string;
};

export type DriverTotals = {
  miles: number;
  revenue: number;
  gas: number;
  expenses: number;
  net: number;
};
