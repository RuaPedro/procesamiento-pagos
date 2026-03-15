import type { PaymentMethod } from '../types/payment';

type PaymentMethodSelectorProps = {
  methods: PaymentMethod[];
  selectedMethodCode: string;
  isLoading: boolean;
  onSelect: (methodCode: string) => void;
};

export function PaymentMethodSelector({
  methods,
  selectedMethodCode,
  isLoading,
  onSelect,
}: PaymentMethodSelectorProps) {
  return (
    <section className="surface-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Paso 1</span>
          <h2>Selecciona el método de pago</h2>
        </div>
        <p>Agregar un nuevo método solo requiere una nueva clase en el backend.</p>
      </div>

      {isLoading ? <p className="empty-state">Cargando métodos disponibles...</p> : null}

      {!isLoading && methods.length === 0 ? (
        <p className="empty-state">No se encontraron métodos de pago para simular.</p>
      ) : null}

      <div className="method-grid">
        {methods.map((method) => {
          const isSelected = method.code === selectedMethodCode;
          return (
            <button
              key={method.code}
              className={`method-card ${isSelected ? 'selected' : ''}`}
              type="button"
              onClick={() => onSelect(method.code)}
            >
              <div className="method-card-top">
                <strong>{method.name}</strong>
                <span>{method.provider}</span>
              </div>
              <p>{method.description}</p>
              <div className="method-meta">
                <small>{method.fee_label}</small>
                <small>{method.estimated_time}</small>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
