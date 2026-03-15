import type { PaymentMethod, PaymentPayload, PaymentResult } from '../types/payment';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000/api';

type ApiError = {
  detail?: string;
};

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    let detail = 'Ocurrió un error al comunicarse con la API.';

    try {
      const errorPayload = (await response.json()) as ApiError;
      if (errorPayload.detail) {
        detail = errorPayload.detail;
      }
    } catch {
      detail = 'La API devolvió una respuesta inválida.';
    }

    throw new Error(detail);
  }

  return (await response.json()) as T;
}

export async function fetchPaymentMethods(): Promise<PaymentMethod[]> {
  const data = await request<{ methods: PaymentMethod[] }>('/payment-methods/');
  return data.methods;
}

export async function simulatePayment(payload: PaymentPayload): Promise<PaymentResult> {
  return request<PaymentResult>('/payments/simulate/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
