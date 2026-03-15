import { useEffect, useState } from 'react';

import { fetchPaymentMethods } from '../services/paymentApi';
import type { PaymentMethod } from '../types/payment';

type UsePaymentMethodsResult = {
  methods: PaymentMethod[];
  isLoading: boolean;
  error: string;
  refresh: () => Promise<void>;
};

export function usePaymentMethods(): UsePaymentMethodsResult {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMethods = async () => {
    setIsLoading(true);
    setError('');

    try {
      const data = await fetchPaymentMethods();
      setMethods(data);
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : 'No fue posible cargar los métodos de pago.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadMethods();
  }, []);

  return {
    methods,
    isLoading,
    error,
    refresh: loadMethods,
  };
}
