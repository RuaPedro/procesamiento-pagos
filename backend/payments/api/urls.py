from django.urls import path

from .views import PaymentMethodListView, PaymentSimulationView

urlpatterns = [
    path('payment-methods/', PaymentMethodListView.as_view(), name='payment-method-list'),
    path('payments/simulate/', PaymentSimulationView.as_view(), name='payment-simulation'),
]
