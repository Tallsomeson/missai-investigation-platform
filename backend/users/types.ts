export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  plan_type: string;
  wallet_address: string | null;
  country: string | null;
  language: string;
  created_at: string;
  subscription_expires_at: string | null;
}
