from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from payments.services.bootstrap import build_payment_application_service
from payments.services.exceptions import UnknownPaymentMethodError

from .serializers import PaymentSimulationSerializer


class PaymentMethodListView(APIView):
    def get(self, request):
        service = build_payment_application_service()
        return Response({'methods': service.list_methods()})


class PaymentSimulationView(APIView):
    def post(self, request):
        serializer = PaymentSimulationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        service = build_payment_application_service()

        try:
            result = service.process_payment(
                method_code=serializer.validated_data['method'],
                payment_request=serializer.to_domain(),
            )
        except UnknownPaymentMethodError as exc:
            return Response({'detail': str(exc)}, status=status.HTTP_404_NOT_FOUND)

        return Response(
            {
                'status': result.status,
                'message': result.message,
                'method': {
                    'code': result.method_code,
                    'name': result.method_name,
                },
                'amount': f'{result.amount:.2f}',
                'currency': result.currency,
                'customer': {
                    'name': result.customer_name,
                    'email': result.customer_email,
                },
                'description': result.description,
                'provider_message': result.provider_message,
                'transaction_reference': result.transaction_reference,
            },
            status=status.HTTP_200_OK,
        )
