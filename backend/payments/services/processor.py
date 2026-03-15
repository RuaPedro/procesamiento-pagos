from payments.domain.entities import PaymentRequest, PaymentResult
from payments.domain.interfaces import PaymentMethod


class PaymentProcessor:
    """Clase de alto nivel que depende de la abstracción PaymentMethod."""

    def __init__(self, payment_method: PaymentMethod) -> None:
        self._payment_method = payment_method

    def process(self, payment_request: PaymentRequest) -> PaymentResult:
        return self._payment_method.pay(payment_request)
