import type { Driver, DriverFormState } from "../types";
import type { ChangeEvent, FormEvent } from "react";
import { DriverForm } from "./DriverForm";
import { DriverList } from "./DriverList";

type DriverSidebarProps = {
  drivers: Driver[];
  selectedDriverId: string;
  driverForm: DriverFormState;
  onSelectDriver: (driverId: string) => void;
  onDriverFormChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onDriverFormSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function DriverSidebar({
  drivers,
  selectedDriverId,
  driverForm,
  onSelectDriver,
  onDriverFormChange,
  onDriverFormSubmit,
}: DriverSidebarProps) {
  return (
    <aside className="sidebar">
      <section className="panel">
        <h2>Conductores</h2>
        <DriverList
          drivers={drivers}
          selectedDriverId={selectedDriverId}
          onSelectDriver={onSelectDriver}
        />
        <DriverForm
          formState={driverForm}
          onChange={onDriverFormChange}
          onSubmit={onDriverFormSubmit}
        />
      </section>
    </aside>
  );
}
