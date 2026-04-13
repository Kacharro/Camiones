import type { ChangeEvent, FormEvent } from "react";
import type { DriverFormState } from "../types";

type DriverFormProps = {
  formState: DriverFormState;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function DriverForm({ formState, onChange, onSubmit }: DriverFormProps) {
  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h3>Agregar conductor</h3>
      <label>
        Nombre
        <input
          name="name"
          value={formState.name}
          onChange={onChange}
          placeholder="Nombre completo"
        />
      </label>
      <label>
        Teléfono
        <input
          name="phone"
          value={formState.phone}
          onChange={onChange}
          placeholder="Teléfono o WhatsApp"
        />
      </label>
      <label>
        Camión / Placa
        <input
          name="truck"
          value={formState.truck}
          onChange={onChange}
          placeholder="Ej. ABC-1234"
        />
      </label>
      <label>
        Notas
        <textarea
          name="notes"
          value={formState.notes}
          onChange={onChange}
          placeholder="Comentarios sobre el conductor"
          rows={3}
        />
      </label>
      <button type="submit" className="primary-button">
        Guardar conductor
      </button>
    </form>
  );
}
