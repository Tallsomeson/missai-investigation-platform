export interface Campaign {
  id: string;
  case_id: string;
  family_user_id: string;
  title: string;
  story: string | null;
  goal_usdc: number;
  current_amount_usdc: number;
  currency: string;
  is_public: boolean;
  show_donors: boolean;
  status: string;
  on_chain_address: string | null;
  created_at: string;
}

export interface FundraisingTransaction {
  id: string;
  campaign_id: string;
  tx_type: string;
  amount_usdc: number;
  from_address: string | null;
  to_address: string | null;
  tx_hash: string | null;
  donor_name: string | null;
  anonymous: boolean;
  status: string;
  created_at: string;
}
