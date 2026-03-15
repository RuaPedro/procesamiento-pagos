from decimal import Decimal

from rest_framework import serializers

from payments.domain.entities import PaymentRequest


class PaymentSimulationSerializer(serializers.Serializer):
    method = serializers.CharField(max_length=30)
    amount = serializers.DecimalField(max_digits=10, decimal_places=2, min_value=Decimal('0.01'))
    currency = serializers.CharField(max_length=3)
    customer_name = serializers.CharField(max_length=120)
    customer_email = serializers.EmailField()
    description = serializers.CharField(max_length=200, allow_blank=True)

    def to_domain(self) -> PaymentRequest:
        data = self.validated_data
        return PaymentRequest(
            amount=data['amount'],
            currency=data['currency'].upper(),
            customer_name=data['customer_name'].strip(),
            customer_email=data['customer_email'].strip().lower(),
            description=data['description'].strip() or 'Pago simulado desde la app web',
        )
