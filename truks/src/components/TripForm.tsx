import type { ChangeEvent, FormEvent } from "react";
import type { TripFormState } from "../types";

type TripFormProps = {
  formState: TripFormState;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function TripForm({ formState, onChange, onSubmit }: TripFormProps) {
  return (
    <form className="trip-form" onSubmit={onSubmit}>
      <div className="grid-two-columns">
        <label>
          Fecha
          <input
            type="date"
            name="date"
            value={formState.date}
            onChange={onChange}
          />
        </label>
        <label>
          Origen
          <input
            name="origin"
            value={formState.origin}
            onChange={onChange}
            placeholder="Ciudad de carga"
          />
        </label>
        <label>
          Destino
          <input
            name="destination"
            value={formState.destination}
            onChange={onChange}
            placeholder="Ciudad de descarga"
          />
        </label>
        <label>
          Millas
          <input
            type="number"
            name="miles"
            value={formState.miles}
            onChange={onChange}
            placeholder="0"
            min="0"
          />
        </label>
        <label>
          Precio
          <input
            type="number"
            name="price"
            value={formState.price}
            onChange={onChange}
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
            value={formState.gasBill}
            onChange={onChange}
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
            value={formState.otherExpenses}
            onChange={onChange}
            placeholder="0.00"
            min="0"
            step="0.01"
          />
        </label>
        <label className="full-width">
          Notas del viaje
          <textarea
            name="notes"
            value={formState.notes}
            onChange={onChange}
            placeholder="Comentarios, peajes, tiempos, etc."
            rows={3}
          />
        </label>
      </div>
      <button type="submit" className="primary-button">
        Guardar viaje
      </button>
    </form>
  );
}
