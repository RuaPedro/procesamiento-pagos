export type PaymentMethod = {
  code: string;
  name: string;
  provider: string;
  description: string;
  fee_label: string;
  estimated_time: string;
};

export type PaymentFormValues = {
  method: string;
  amount: string;
  currency: string;
  customerName: string;
  customerEmail: string;
  description: string;
};

export type PaymentPayload = {
  method: string;
  amount: string;
  currency: string;
  customer_name: string;
  customer_email: string;
  description: string;
};

export type PaymentResult = {
  status: string;
  message: string;
  method: {
    code: string;
    name: string;
  };
  amount: string;
  currency: string;
  customer: {
    name: string;
    email: string;
  };
  description: string;
  provider_message: string;
  transaction_reference: string;
};
