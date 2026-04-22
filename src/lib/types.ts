export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  currency: string;
  image: string;
  condition: 'new' | 'like-new' | 'good' | 'fair';
  seller: {
    name: string;
    rating: number;
    location: string;
  };
  carbon: {
    co2_kg: number;
    is_offset: boolean;
  };
  interested_count: number;
  description: string;
}

export interface LogisticsQuote {
  provider: string;
  provider_code: string;
  price: number;
  eta_days: number;
  co2_kg: number;
}

export interface CarbonFootprint {
  reference_id: string;
  co2_kg: number;
  offset_co2_kg: number;
  net_co2_kg: number;
  is_carbon_neutral: boolean;
  transport_mode: string;
  distance_km: number;
  weight_kg: number;
  calculated_at: string;
}

export interface CarbonCredit {
  id: string;
  co2_kg: number;
  price_usd: number;
  status: 'available' | 'sold' | 'retired';
  issued_at: string;
}

export interface CarbonDashboard {
  shop: string;
  total_co2_kg: number;
  offset_co2_kg: number;
  net_co2_kg: number;
  credits_purchased: number;
  carbon_score: number;
  score_label: string;
  recent_calculations: CarbonFootprint[];
}

export interface PaymentResult {
  success: boolean;
  transaction?: {
    id: string;
    redirectUrl: string;
  };
  routing?: {
    provider: string;
    reason: string;
  };
  fee?: {
    fee: number;
    feePercent: number;
  };
}
