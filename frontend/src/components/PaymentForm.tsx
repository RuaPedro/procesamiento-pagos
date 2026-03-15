import type { PaymentFormValues, PaymentMethod } from '../types/payment';

type PaymentFormProps = {
  values: PaymentFormValues;
  selectedMethod: PaymentMethod | null;
  isSubmitting: boolean;
  submitError: string;
  onFieldChange: (field: keyof PaymentFormValues, value: string) => void;
  onSubmit: () => void;
};

export function PaymentForm({
  values,
  selectedMethod,
  isSubmitting,
  submitError,
  onFieldChange,
  onSubmit,
}: PaymentFormProps) {
  return (
    <section className="surface-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Paso 2</span>
          <h2>Captura los datos a simular</h2>
        </div>
        <p>El backend valida y transforma la solicitud antes de procesarla.</p>
      </div>

      <form
        className="payment-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label>
          Nombre del cliente
          <input
            value={values.customerName}
            onChange={(event) => onFieldChange('customerName', event.target.value)}
            name="customerName"
            placeholder="Nombre completo"
            required
          />
        </label>

        <label>
          Correo electrónico
          <input
            value={values.customerEmail}
            onChange={(event) => onFieldChange('customerEmail', event.target.value)}
            name="customerEmail"
            type="email"
            placeholder="correo@ejemplo.com"
            required
          />
        </label>

        <div className="two-columns">
          <label>
            Monto
            <input
              value={values.amount}
              onChange={(event) => onFieldChange('amount', event.target.value)}
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              required
            />
          </label>

          <label>
            Moneda
            <input
              value={values.currency}
              onChange={(event) => onFieldChange('currency', event.target.value.toUpperCase())}
              name="currency"
              maxLength={3}
              required
            />
          </label>
        </div>

        <label>
          Concepto
          <textarea
            value={values.description}
            onChange={(event) => onFieldChange('description', event.target.value)}
            name="description"
            rows={4}
            placeholder="Describe el motivo del cobro"
          />
        </label>

        <div className="method-summary">
          <div>
            <span>Método seleccionado</span>
            <strong>{selectedMethod?.name ?? 'Selecciona un método'}</strong>
          </div>
          <div>
            <span>Proveedor</span>
            <strong>{selectedMethod?.provider ?? 'Sin definir'}</strong>
          </div>
        </div>

        {submitError ? <p className="error-banner">{submitError}</p> : null}

        <button className="primary-button" type="submit" disabled={isSubmitting || !values.method}>
          {isSubmitting ? 'Procesando simulación...' : 'Simular pago'}
        </button>
      </form>
    </section>
  );
}
