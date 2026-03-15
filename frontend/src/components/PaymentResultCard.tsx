import type { PaymentResult } from '../types/payment';

type PaymentResultCardProps = {
  result: PaymentResult | null;
};

export function PaymentResultCard({ result }: PaymentResultCardProps) {
  return (
    <section className="surface-card result-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Paso 3</span>
          <h2>Resultado de la simulación</h2>
        </div>
        <p>La respuesta proviene directamente de la API de Django.</p>
      </div>

      {!result ? (
        <p className="empty-state">
          Todavía no hay transacción. Completa el formulario y ejecuta la simulación.
        </p>
      ) : (
        <>
          <div className="receipt-pill">
            <strong>{result.status.toUpperCase()}</strong>
            <span>{result.method.name}</span>
          </div>

          <dl className="receipt-grid">
            <div>
              <dt>Referencia</dt>
              <dd>{result.transaction_reference}</dd>
            </div>
            <div>
              <dt>Monto</dt>
              <dd>
                {result.currency} {result.amount}
              </dd>
            </div>
            <div>
              <dt>Cliente</dt>
              <dd>{result.customer.name}</dd>
            </div>
            <div>
              <dt>Correo</dt>
              <dd>{result.customer.email}</dd>
            </div>
          </dl>

          <div className="message-box">
            <h3>{result.message}</h3>
            <p>{result.provider_message}</p>
            <small>{result.description}</small>
          </div>
        </>
      )}
    </section>
  );
}
