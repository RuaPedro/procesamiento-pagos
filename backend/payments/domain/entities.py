from dataclasses import dataclass
from decimal import Decimal


@dataclass(frozen=True)
class PaymentRequest:
    amount: Decimal
    currency: str
    customer_name: str
    customer_email: str
    description: str


@dataclass(frozen=True)
class PaymentResult:
    method_code: str
    method_name: str
    amount: Decimal
    currency: str
    customer_name: str
    customer_email: str
    description: str
    status: str
    message: str
    provider_message: str
    transaction_reference: str
