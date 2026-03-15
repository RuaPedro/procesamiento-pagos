from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from decimal import Decimal
from uuid import uuid4


@dataclass(frozen=True)
class PaymentRequest:
    amount: Decimal
    currency: str
    customer_name: str


class PaymentMethod(ABC):
    @abstractmethod
    def pay(self, request: PaymentRequest) -> str:
        """Procesa el pago y regresa un mensaje con el resultado."""


class PayPalPayment(PaymentMethod):
    def pay(self, request: PaymentRequest) -> str:
        reference = f'PAYPAL-{uuid4().hex[:8].upper()}'
        return (
            f'PayPal aprobó el pago de {request.currency} {request.amount:.2f} '
            f'para {request.customer_name}. Referencia: {reference}'
        )


class StripePayment(PaymentMethod):
    def pay(self, request: PaymentRequest) -> str:
        reference = f'STRIPE-{uuid4().hex[:8].upper()}'
        return (
            f'Stripe aprobó el pago de {request.currency} {request.amount:.2f} '
            f'para {request.customer_name}. Referencia: {reference}'
        )


class PaymentProcessor:
    def __init__(self, payment_method: PaymentMethod) -> None:
        self._payment_method = payment_method

    def process(self, request: PaymentRequest) -> str:
        return self._payment_method.pay(request)


if __name__ == '__main__':
    payment_request = PaymentRequest(
        amount=Decimal('349.90'),
        currency='MXN',
        customer_name='Pedro Pérez',
    )

    for method in (PayPalPayment(), StripePayment()):
        processor = PaymentProcessor(method)
        print(processor.process(payment_request))
