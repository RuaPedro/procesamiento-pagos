import { useEffect, useMemo, useState } from 'react';

import { PaymentForm } from './components/PaymentForm';
import { PaymentMethodSelector } from './components/PaymentMethodSelector';
import { PaymentResultCard } from './components/PaymentResultCard';
import { PaymentResultModal } from './components/PaymentResultModal';
import { SolidHighlights } from './components/SolidHighlights';
import { usePaymentMethods } from './hooks/usePaymentMethods';
import { simulatePayment } from './services/paymentApi';
import type { PaymentFormValues, PaymentResult } from './types/payment';

const initialFormValues: PaymentFormValues = {
  method: '',
  amount: '499.00',
  currency: 'MXN',
  customerName: 'Pedro Perez',
  customerEmail: 'pedro@example.com',
  description: 'Pago de prueba para la actividad de SOLID',
};

export default function App() {
  const { methods, isLoading, error, refresh } = usePaymentMethods();
  const [formValues, setFormValues] = useState<PaymentFormValues>(initialFormValues);
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!formValues.method && methods.length > 0) {
      setFormValues((current) => ({ ...current, method: methods[0].code }));
    }
  }, [methods, formValues.method]);

  const selectedMethod = useMemo(
    () => methods.find((method) => method.code === formValues.method) ?? null,
    [methods, formValues.method],
  );

  const handleFieldChange = (field: keyof PaymentFormValues, value: string) => {
    setFormValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const paymentResult = await simulatePayment({
        method: formValues.method,
        amount: formValues.amount,
        currency: formValues.currency,
        customer_name: formValues.customerName,
        customer_email: formValues.customerEmail,
        description: formValues.description,
      });
      setResult(paymentResult);
      setIsResultModalOpen(true);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : 'No fue posible completar la simulacion del pago.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <main className="app-shell">
        <section className="hero-panel">
          <div className="hero-copy surface-card">
            <span className="eyebrow">Actividad SOLID + Django + React</span>
            <h1>Simulador de procesamiento de pagos con arquitectura desacoplada</h1>
            <p className="hero-text">
              La app no cobra de verdad. Solo demuestra como un procesador puede trabajar con
              diferentes metodos de pago sin depender de implementaciones concretas.
            </p>
            <div className="hero-stats">
              <article>
                <strong>{methods.length || 2}</strong>
                <span>Metodos simulados</span>
              </article>
              <article>
                <strong>DIP</strong>
                <span>Procesador basado en abstracciones</span>
              </article>
              <article>
                <strong>SRP</strong>
                <span>Formulario, API y dominio separados</span>
              </article>
            </div>
          </div>

          <div className="surface-card status-card">
            <h2>Estado de la integracion</h2>
            <p>Frontend en React + TypeScript consumiendo la API de Django en tiempo real.</p>
            <dl>
              <div>
                <dt>API</dt>
                <dd>{error ? 'Sin conexion' : 'Disponible'}</dd>
              </div>
              <div>
                <dt>Base URL</dt>
                <dd>{import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000/api'}</dd>
              </div>
              <div>
                <dt>Ultima accion</dt>
                <dd>{result ? result.message : 'Esperando simulacion'}</dd>
              </div>
            </dl>
            {error ? (
              <button className="ghost-button" type="button" onClick={() => void refresh()}>
                Reintentar carga de metodos
              </button>
            ) : null}
          </div>
        </section>

        <section className="workspace-grid">
          <div className="stack-column">
            <PaymentMethodSelector
              methods={methods}
              selectedMethodCode={formValues.method}
              isLoading={isLoading}
              onSelect={(methodCode) => handleFieldChange('method', methodCode)}
            />

            <PaymentForm
              values={formValues}
              selectedMethod={selectedMethod}
              isSubmitting={isSubmitting}
              submitError={submitError}
              onFieldChange={handleFieldChange}
              onSubmit={handleSubmit}
            />
          </div>

          <div className="stack-column">
            <PaymentResultCard
              result={result}
              onOpenModal={() => setIsResultModalOpen(true)}
            />
            <SolidHighlights />
          </div>
        </section>
      </main>

      <PaymentResultModal
        result={result}
        isOpen={isResultModalOpen}
        onClose={() => setIsResultModalOpen(false)}
      />
    </>
  );
}
