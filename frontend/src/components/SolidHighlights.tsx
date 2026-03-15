const principles = [
  {
    title: 'SRP',
    text: 'El dominio de pagos, la capa HTTP y los componentes del formulario están separados por responsabilidad.',
  },
  {
    title: 'OCP',
    text: 'Para agregar otro método de pago basta con implementar la interfaz y registrarlo.',
  },
  {
    title: 'LSP',
    text: 'PayPal y Stripe pueden sustituirse porque ambos cumplen el mismo contrato de pago.',
  },
  {
    title: 'ISP',
    text: 'La interfaz PaymentMethod expone solo la operación que el procesador realmente necesita.',
  },
  {
    title: 'DIP',
    text: 'PaymentProcessor depende de la abstracción PaymentMethod, no de clases concretas.',
  },
];

export function SolidHighlights() {
  return (
    <section className="surface-card">
      <div className="section-heading">
        <div>
          <span className="eyebrow">SOLID aplicado</span>
          <h2>Cómo se refleja en la app</h2>
        </div>
        <p>La estructura replica el objetivo de la actividad, no solo la interfaz visual.</p>
      </div>

      <div className="principles-list">
        {principles.map((principle) => (
          <article key={principle.title}>
            <strong>{principle.title}</strong>
            <p>{principle.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
