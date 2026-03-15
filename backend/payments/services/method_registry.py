from collections.abc import Iterable

from payments.domain.interfaces import PaymentMethod

from .exceptions import UnknownPaymentMethodError


class PaymentMethodRegistry:
    def __init__(self, methods: Iterable[PaymentMethod]) -> None:
        self._methods = {method.code: method for method in methods}

    def list(self) -> list[PaymentMethod]:
        return list(self._methods.values())

    def get(self, code: str) -> PaymentMethod:
        try:
            return self._methods[code]
        except KeyError as exc:
            raise UnknownPaymentMethodError(f'No existe el método de pago "{code}".') from exc
