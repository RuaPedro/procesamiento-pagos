import type { PaymentResult } from '../types/payment';

type PaymentResultCardProps = {
  result: PaymentResult | null;
  onOpenModal: () => void;
};

export function PaymentResultCard({ result, onOpenModal }: PaymentResultCardProps) {
  return (
    <section className="surface-card result-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Paso 3</span>
          <h2>Comprobante en modal</h2>
        </div>
        <p>El detalle completo del pago se abre automaticamente cuando termina la simulacion.</p>
      </div>

      {!result ? (
        <div className="result-placeholder">
          <p className="empty-state">
            Cuando ejecutes el pago, la app mostrara el resultado en una ventana modal con la
            referencia, el metodo y los datos del cliente.
          </p>
        </div>
      ) : (
        <>
          <div className="receipt-pill">
            <strong>{result.status.toUpperCase()}</strong>
            <span>{result.method.name}</span>
          </div>

          <dl className="receipt-grid compact">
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
          </dl>

          <div className="message-box">
            <h3>Ultima simulacion lista</h3>
            <p>{result.message}</p>
            <small>Puedes reabrir el comprobante cuando quieras.</small>
          </div>

          <button className="ghost-button" type="button" onClick={onOpenModal}>
            Ver comprobante completo
          </button>
        </>
      )}
    </section>
  );
}
