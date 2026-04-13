import { useEffect, useMemo, useState } from "react";
import "./App.css";

type Trip = {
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

type Driver = {
  id: string;
  name: string;
  phone: string;
  truck: string;
  notes: string;
  trips: Trip[];
};

const STORAGE_KEY = "truk-drivers-app";

const emptyDriverForm = {
  name: "",
  phone: "",
  truck: "",
  notes: "",
};

const emptyTripForm = {
  date: "",
  origin: "",
  destination: "",
  miles: "",
  price: "",
  gasBill: "",
  otherExpenses: "",
  notes: "",
};

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function App() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selectedDriverId, setSelectedDriverId] = useState<string>("");
  const [driverForm, setDriverForm] = useState(emptyDriverForm);
  const [tripForm, setTripForm] = useState(emptyTripForm);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Driver[];
        setDrivers(parsed);
        if (parsed.length > 0) {
          setSelectedDriverId(parsed[0].id);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drivers));
  }, [drivers]);

  const selectedDriver =
    drivers.find((driver) => driver.id === selectedDriverId) ||
    drivers[0] ||
    null;

  useEffect(() => {
    if (!selectedDriver && drivers.length > 0) {
      setSelectedDriverId(drivers[0].id);
    }
  }, [drivers, selectedDriver]);

  const totals = useMemo(() => {
    if (!selectedDriver) {
      return {
        miles: 0,
        revenue: 0,
        gas: 0,
        expenses: 0,
        net: 0,
      };
    }

    const miles = selectedDriver.trips.reduce(
      (sum, trip) => sum + trip.miles,
      0,
    );
    const revenue = selectedDriver.trips.reduce(
      (sum, trip) => sum + trip.price,
      0,
    );
    const gas = selectedDriver.trips.reduce(
      (sum, trip) => sum + trip.gasBill,
      0,
    );
    const expenses = selectedDriver.trips.reduce(
      (sum, trip) => sum + trip.otherExpenses,
      0,
    );

    return {
      miles,
      revenue,
      gas,
      expenses,
      net: revenue - gas - expenses,
    };
  }, [selectedDriver]);

  const handleDriverChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setDriverForm((current) => ({ ...current, [name]: value }));
  };

  const handleTripChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setTripForm((current) => ({ ...current, [name]: value }));
  };

  const handleDriverSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!driverForm.name.trim()) {
      return;
    }

    const newDriver: Driver = {
      id: createId(),
      name: driverForm.name.trim(),
      phone: driverForm.phone.trim(),
      truck: driverForm.truck.trim(),
      notes: driverForm.notes.trim(),
      trips: [],
    };

    setDrivers((current) => [...current, newDriver]);
    setSelectedDriverId(newDriver.id);
    setDriverForm(emptyDriverForm);
  };

  const handleTripSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedDriver) {
      return;
    }

    const miles = Number(tripForm.miles || 0);
    const price = Number(tripForm.price || 0);
    const gasBill = Number(tripForm.gasBill || 0);
    const otherExpenses = Number(tripForm.otherExpenses || 0);

    const newTrip: Trip = {
      id: createId(),
      date: tripForm.date || new Date().toISOString().slice(0, 10),
      origin: tripForm.origin.trim(),
      destination: tripForm.destination.trim(),
      miles,
      price,
      gasBill,
      otherExpenses,
      notes: tripForm.notes.trim(),
    };

    setDrivers((current) =>
      current.map((driver) =>
        driver.id === selectedDriver.id
          ? { ...driver, trips: [newTrip, ...driver.trips] }
          : driver,
      ),
    );

    setTripForm(emptyTripForm);
  };

  const handleSelectDriver = (driverId: string) => {
    setSelectedDriverId(driverId);
  };

  const handleRemoveDriver = (driverId: string) => {
    if (
      !window.confirm(
        "Eliminar este conductor también eliminará sus viajes. Continuar?",
      )
    ) {
      return;
    }
    setDrivers((current) => current.filter((driver) => driver.id !== driverId));
    if (selectedDriverId === driverId) {
      setSelectedDriverId("");
    }
  };

  const handleRemoveTrip = (tripId: string) => {
    if (!selectedDriver) {
      return;
    }
    setDrivers((current) =>
      current.map((driver) =>
        driver.id === selectedDriver.id
          ? {
              ...driver,
              trips: driver.trips.filter((trip) => trip.id !== tripId),
            }
          : driver,
      ),
    );
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Truk Driver Trip Manager</h1>
          <p>
            Agrega conductores y registra viajes con millas, precio, gasolina y
            gastos.
          </p>
        </div>
      </header>

      <div className="content-grid">
        <aside className="sidebar">
          <section className="panel">
            <h2>Conductores</h2>
            {drivers.length === 0 ? (
              <p className="empty-state">
                No hay conductores. Agrega uno para empezar.
              </p>
            ) : (
              <div className="driver-list">
                {drivers.map((driver) => (
                  <button
                    key={driver.id}
                    type="button"
                    className={`driver-item ${driver.id === selectedDriver?.id ? "active" : ""}`}
                    onClick={() => handleSelectDriver(driver.id)}
                  >
                    <span>{driver.name}</span>
                    <small>{driver.truck || "Sin placa"}</small>
                  </button>
                ))}
              </div>
            )}

            <form className="form-card" onSubmit={handleDriverSubmit}>
              <h3>Agregar conductor</h3>
              <label>
                Nombre
                <input
                  name="name"
                  value={driverForm.name}
                  onChange={handleDriverChange}
                  placeholder="Nombre completo"
                />
              </label>
              <label>
                Teléfono
                <input
                  name="phone"
                  value={driverForm.phone}        
                  onChange={handleDriverChange}
                  placeholder="Teléfono o WhatsApp"
                />
              </label>
              <label>
                Camión / Placa
                <input
                  name="truck"
                  value={driverForm.truck}
                  onChange={handleDriverChange}
                  placeholder="Ej. ABC-1234"
                />
              </label>
              <label>
                Notas
                <textarea
                  name="notes"
                  value={driverForm.notes}
                  onChange={handleDriverChange}
                  placeholder="Comentarios sobre el conductor"
                  rows={3}
                />
              </label>
              <button type="submit" className="primary-button">
                Guardar conductor
              </button>
            </form>
          </section>
        </aside>

        <main className="main-panel">
          {selectedDriver ? (
            <>
              <section className="panel driver-summary">
                <div className="heading-row">
                  <div>
                    <h2>Perfil de {selectedDriver.name}</h2>
                    <p>
                      {selectedDriver.truck
                        ? `${selectedDriver.truck} · ${selectedDriver.phone}`
                        : selectedDriver.phone}
                    </p>
                  </div>
                  <button
                    className="danger-button"
                    type="button"
                    onClick={() => handleRemoveDriver(selectedDriver.id)}
                  >
                    Eliminar conductor
                  </button>
                </div>
                {selectedDriver.notes && (
                  <p className="notes">Notas: {selectedDriver.notes}</p>
                )}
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

              <section className="panel form-card">
                <h3>Agregar viaje</h3>
                <form onSubmit={handleTripSubmit} className="trip-form">
                  <div className="grid-two-columns">
                    <label>
                      Fecha
                      <input
                        type="date"
                        name="date"
                        value={tripForm.date}
                        onChange={handleTripChange}
                      />
                    </label>
                    <label>
                      Origen
                      <input
                        name="origin"
                        value={tripForm.origin}
                        onChange={handleTripChange}
                        placeholder="Ciudad de carga"
                      />
                    </label>
                    <label>
                      Destino
                      <input
                        name="destination"
                        value={tripForm.destination}
                        onChange={handleTripChange}
                        placeholder="Ciudad de descarga"
                      />
                    </label>
                    <label>
                      Millas
                      <input
                        type="number"
                        name="miles"
                        value={tripForm.miles}
                        onChange={handleTripChange}
                        placeholder="0"
                        min="0"
                      />
                    </label>
                    <label>
                      Precio
                      <input
                        type="number"
                        name="price"
                        value={tripForm.price}
                        onChange={handleTripChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                      />
                    </label>
                    <label>
                      Gasolina
                      <input
                        type="number"
                        name="gasBill"
                        value={tripForm.gasBill}
                        onChange={handleTripChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                      />
                    </label>
                    <label>
                      Otros gastos
                      <input
                        type="number"
                        name="otherExpenses"
                        value={tripForm.otherExpenses}
                        onChange={handleTripChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                      />
                    </label>
                    <label className="full-width">
                      Notas del viaje
                      <textarea
                        name="notes"
                        value={tripForm.notes}
                        onChange={handleTripChange}
                        placeholder="Comentarios, peajes, tiempos, etc."
                        rows={3}
                      />
                    </label>
                  </div>
                  <button type="submit" className="primary-button">
                    Guardar viaje
                  </button>
                </form>
              </section>

              <section className="panel">
                <div className="heading-row">
                  <h3>Viajes de {selectedDriver.name}</h3>
                  <span>{selectedDriver.trips.length} viaje(s)</span>
                </div>
                {selectedDriver.trips.length === 0 ? (
                  <p className="empty-state">
                    Aún no hay viajes registrados para este conductor.
                  </p>
                ) : (
                  <div className="trip-list">
                    {selectedDriver.trips.map((trip) => (
                      <article key={trip.id} className="trip-card">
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
                            onClick={() => handleRemoveTrip(trip.id)}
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
                        {trip.notes && (
                          <p className="trip-notes">Notas: {trip.notes}</p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </>
          ) : (
            <div className="panel empty-state">
              Selecciona un conductor o crea uno nuevo para comenzar.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
