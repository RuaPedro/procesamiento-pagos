from payments.domain.methods import PayPalPayment, StripePayment

from .method_registry import PaymentMethodRegistry
from .payment_service import PaymentApplicationService


def build_payment_application_service() -> PaymentApplicationService:
    registry = PaymentMethodRegistry(
        methods=[
            PayPalPayment(),
            StripePayment(),
        ]
    )
    return PaymentApplicationService(registry)
