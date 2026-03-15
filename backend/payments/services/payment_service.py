from payments.domain.entities import PaymentRequest, PaymentResult

from .method_registry import PaymentMethodRegistry
from .processor import PaymentProcessor


class PaymentApplicationService:
    def __init__(self, registry: PaymentMethodRegistry) -> None:
        self._registry = registry

    def list_methods(self) -> list[dict[str, str]]:
        methods = []
        for method in self._registry.list():
            methods.append(
                {
                    'code': method.code,
                    'name': method.display_name,
                    'provider': method.provider_name,
                    'description': method.description,
                    'fee_label': method.fee_label,
                    'estimated_time': method.estimated_time,
                }
            )
        return methods

    def process_payment(self, method_code: str, payment_request: PaymentRequest) -> PaymentResult:
        payment_method = self._registry.get(method_code)
        processor = PaymentProcessor(payment_method)
        return processor.process(payment_request)
