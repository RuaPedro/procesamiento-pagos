import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import type { PaymentResult } from '../types/payment';

type PaymentResultModalProps = {
  result: PaymentResult | null;
  isOpen: boolean;
  onClose: () => void;
};

export function PaymentResultModal({ result, isOpen, onClose }: PaymentResultModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !result) {
    return null;
  }

  return createPortal(
    <div
      aria-modal="true"
      className="modal-overlay"
      role="dialog"
      onClick={onClose}
    >
      <section
        aria-labelledby="payment-result-title"
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow">Pago simulado</span>
            <h2 id="payment-result-title">Comprobante de simulacion</h2>
          </div>
          <button
            aria-label="Cerrar comprobante"
            className="modal-close-button"
            type="button"
            onClick={onClose}
          >
            Cerrar
          </button>
        </div>

        <div className="modal-hero">
          <div className="receipt-pill">
            <strong>{result.status.toUpperCase()}</strong>
            <span>{result.method.name}</span>
          </div>
          <p>{result.provider_message}</p>
        </div>

        <dl className="receipt-grid modal-receipt-grid">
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

        <div className="message-box modal-message-box">
          <h3>{result.message}</h3>
          <p>{result.description}</p>
        </div>

        <div className="modal-actions">
          <button className="ghost-button" type="button" onClick={onClose}>
            Seguir simulando
          </button>
        </div>
      </section>
    </div>,
    document.body,
  );
}
