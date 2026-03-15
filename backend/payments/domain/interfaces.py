from abc import ABC, abstractmethod

from .entities import PaymentRequest, PaymentResult


class PaymentMethod(ABC):
    code: str
    display_name: str
    provider_name: str
    description: str
    fee_label: str
    estimated_time: str

    @abstractmethod
    def pay(self, payment_request: PaymentRequest) -> PaymentResult:
        """Procesa un pago y regresa el resultado simulado."""
