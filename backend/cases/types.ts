export interface Case {
  id: string;
  user_id: string;
  first_name: string;
  age: number | null;
  gender: string | null;
  last_seen_location: string;
  last_seen_date: string;
  description: string | null;
  clothing_description: string | null;
  photo_url: string | null;
  status: string;
  is_public: boolean;
  share_photo_publicly: boolean;
  anonymous: boolean;
  on_chain_hash: string | null;
  block_number: number | null;
  created_at: string;
  updated_at: string;
  days_missing?: number;
}

export interface CreateCaseParams {
  user_id: string;
  first_name: string;
  age?: number;
  gender?: string;
  last_seen_location: string;
  last_seen_date: string;
  description?: string;
  clothing_description?: string;
  photo_url?: string;
  is_public?: boolean;
  share_photo_publicly?: boolean;
  anonymous?: boolean;
}

export interface CreateCaseResponse {
  case: Case;
}
