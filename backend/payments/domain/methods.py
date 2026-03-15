from decimal import Decimal, ROUND_HALF_UP
from uuid import uuid4

from .entities import PaymentRequest, PaymentResult
from .interfaces import PaymentMethod


def _format_amount(amount: Decimal) -> Decimal:
    return amount.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)


class PayPalPayment(PaymentMethod):
    code = 'paypal'
    display_name = 'PayPal'
    provider_name = 'PayPal Sandbox'
    description = 'Simula un pago con cuenta PayPal sin conexión a un proveedor real.'
    fee_label = '4.5% + tarifa fija'
    estimated_time = 'Aprobación inmediata'

    def pay(self, payment_request: PaymentRequest) -> PaymentResult:
        amount = _format_amount(payment_request.amount)
        reference = f'PAYPAL-{uuid4().hex[:8].upper()}'
        return PaymentResult(
            method_code=self.code,
            method_name=self.display_name,
            amount=amount,
            currency=payment_request.currency,
            customer_name=payment_request.customer_name,
            customer_email=payment_request.customer_email,
            description=payment_request.description,
            status='approved',
            message='Pago simulado correctamente con PayPal.',
            provider_message='La cuenta PayPal aprobó la operación en modo simulación.',
            transaction_reference=reference,
        )


class StripePayment(PaymentMethod):
    code = 'stripe'
    display_name = 'Stripe'
    provider_name = 'Stripe Test Mode'
    description = 'Simula un cargo con tarjeta usando un flujo inspirado en Stripe.'
    fee_label = '3.6% + tarifa fija'
    estimated_time = 'Confirmación inmediata'

    def pay(self, payment_request: PaymentRequest) -> PaymentResult:
        amount = _format_amount(payment_request.amount)
        reference = f'STRIPE-{uuid4().hex[:8].upper()}'
        return PaymentResult(
            method_code=self.code,
            method_name=self.display_name,
            amount=amount,
            currency=payment_request.currency,
            customer_name=payment_request.customer_name,
            customer_email=payment_request.customer_email,
            description=payment_request.description,
            status='approved',
            message='Pago simulado correctamente con Stripe.',
            provider_message='Stripe autorizó el cargo usando un token de prueba.',
            transaction_reference=reference,
        )
