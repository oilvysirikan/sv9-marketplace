import type {
  User,
  LogisticsQuote,
  CarbonFootprint,
  CarbonCredit,
  CarbonDashboard,
  PaymentResult,
} from './types';

const BASE = import.meta.env.VITE_API_URL || 'https://sv9-router.silvercloud-6d5.workers.dev';

export const api = {
  // Auth
  login: async (email: string, password: string): Promise<{ success: boolean; token: string; user: User }> => {
    const response = await fetch(`${BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },

  // Logistics
  getQuotes: async (origin: string, destination: string, weight: number): Promise<LogisticsQuote[]> => {
    const response = await fetch(`${BASE}/logistics/quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ origin, destination, weight }),
    });
    const data = await response.json();
    return data.quotes || [];
  },

  // Carbon
  getFootprint: async (refId: string): Promise<CarbonFootprint> => {
    const response = await fetch(`${BASE}/carbon/footprint/${refId}`);
    const data = await response.json();
    return data;
  },

  getCredits: async (status?: string): Promise<CarbonCredit[]> => {
    const url = status ? `${BASE}/carbon/credits?status=${status}` : `${BASE}/carbon/credits`;
    const response = await fetch(url);
    const data = await response.json();
    return data.credits || [];
  },

  calculateCarbon: async (data: {
    reference_id: string;
    reference_type: string;
    provider?: string;
    weight_kg: number;
    origin: string;
    destination: string;
    shop?: string;
  }): Promise<{ success: boolean; calculation_id: string; co2_kg: number; credit_price_usd: number }> => {
    const response = await fetch(`${BASE}/carbon/calculate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  getCarbonDashboard: async (shop: string, token: string): Promise<CarbonDashboard> => {
    const response = await fetch(`${BASE}/carbon/dashboard/${shop}`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    const data = await response.json();
    return data;
  },

  // Payment
  createPayment: async (data: {
    shop: string;
    orderId: string;
    amount: number;
    currency: string;
    method: string;
  }, token: string): Promise<PaymentResult> => {
    const response = await fetch(`${BASE}/payment/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};
