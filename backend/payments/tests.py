from decimal import Decimal

from django.test import TestCase
from rest_framework.test import APIClient

from payments.domain.entities import PaymentRequest
from payments.domain.methods import PayPalPayment, StripePayment
from payments.services.method_registry import PaymentMethodRegistry
from payments.services.payment_service import PaymentApplicationService


class PaymentDomainTests(TestCase):
    def test_payment_processor_supports_multiple_methods(self):
        service = PaymentApplicationService(
            PaymentMethodRegistry(
                methods=[
                    PayPalPayment(),
                    StripePayment(),
                ]
            )
        )
        request = PaymentRequest(
            amount=Decimal('199.90'),
            currency='MXN',
            customer_name='Pedro',
            customer_email='pedro@example.com',
            description='Compra de prueba',
        )

        paypal_result = service.process_payment('paypal', request)
        stripe_result = service.process_payment('stripe', request)

        self.assertEqual(paypal_result.method_code, 'paypal')
        self.assertEqual(stripe_result.method_code, 'stripe')
        self.assertEqual(paypal_result.status, 'approved')
        self.assertEqual(stripe_result.status, 'approved')


class PaymentApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_list_payment_methods(self):
        response = self.client.get('/api/payment-methods/')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data['methods']), 2)

    def test_simulate_payment(self):
        response = self.client.post(
            '/api/payments/simulate/',
            {
                'method': 'paypal',
                'amount': '349.90',
                'currency': 'mxn',
                'customer_name': 'Pedro',
                'customer_email': 'pedro@example.com',
                'description': 'Pago de prueba',
            },
            format='json',
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['status'], 'approved')
        self.assertEqual(response.data['method']['code'], 'paypal')
        self.assertEqual(response.data['currency'], 'MXN')
